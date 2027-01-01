// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;
type Lesson = { id: number; title: string; level: number; stage: number; ready: boolean; state: string; due: boolean };
type Question = { id: string; kind: string; prompt: string; answered: boolean | null; choices: { label: string }[] };

describe("lessons with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const { finishExam } = await import("../../testing/finish-exam.js");
  const run = Date.now();
  let mai = "";
  let nam = "";
  let lesson = 0;

  async function signedIn(name: string) {
    const token = randomBytes(32).toString("hex");
    await db.query(
      `WITH u AS (INSERT INTO users (email, password_hash, email_verified_at) VALUES ($1, 'x', now()) RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name, certificate_id) SELECT u.id, 'Mai', certificates.id FROM u, certificates WHERE name = 'TOEIC')
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
      [`${name}.${run}@lessons.test`, hashToken(token)],
    );
    await finishExam(`${name}.${run}@lessons.test`);
    return `session=${token}`;
  }
  async function send(path: string, cookie: string, body?: unknown) {
    const response = await fetch(`${url}/api/lessons${path}`, {
      headers: { "Content-Type": "application/json", cookie },
      ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }),
    });
    return { status: response.status, data: await response.json().catch(() => undefined) };
  }
  /** The right answer to send, or a wrong one. */
  async function answerTo(question: Question, isRight = true) {
    const { rows } = await db.query("SELECT accepted[1] AS typed, (SELECT label FROM options WHERE question_id = questions.id AND is_correct) AS label FROM questions WHERE id = $1", [question.id]);
    const { typed, label } = rows[0];
    if (question.kind !== "choice") return { questionId: question.id, text: isRight ? typed.toUpperCase() : "no idea" };
    return { questionId: question.id, label: isRight ? label : label === "A" ? "B" : "A" };
  }
  const start = async (cookie: string): Promise<Question[]> => (await send(`/${lesson}/start`, cookie, {})).data.questions;
  const mine = async (cookie: string): Promise<Lesson> => (await send("", cookie)).data.lessons.find((one: Lesson) => one.id === lesson);

  /** Practices the whole lesson with this many wrong answers. */
  async function practice(cookie: string, wrong: number) {
    for (const [index, question] of (await start(cookie)).entries()) {
      await send(`/${lesson}/answer`, cookie, await answerTo(question, index >= wrong));
    }
    return send(`/${lesson}/finish`, cookie, {});
  }

  before(async () => {
    mai = await signedIn("mai");
    nam = await signedIn("nam");
  });
  after(async () => {
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@lessons.test`]);
    await db.end();
  });

  test("the list is in order and says which lessons are ready", async () => {
    assert.equal((await send("", "")).status, 401);
    const { data } = await send("", mai);
    const lessons: Lesson[] = data.lessons;
    assert.deepEqual(lessons.map((one) => one.stage), lessons.map((one) => one.stage).toSorted((a, b) => a - b));
    const ready = lessons.filter((one) => one.ready);
    assert.ok(ready.length >= 4);
    assert.ok(ready.every((one) => one.state === "new" && !one.due));
    lesson = lessons.find((one) => one.title === "Because or because of")!.id;
    assert.equal(data.level, 1); // no score yet
    assert.equal(data.next, ready[0].id);
    assert.equal((await send("?level=4", mai)).data.level, 1, "an empty exam opens nothing");
    assert.equal((await send(`/${lesson}`, mai)).status, 403, "it is of level 2");
    assert.equal((await send(`/${lesson}/start`, mai, {})).status, 403);
    await db.query("UPDATE profiles SET start_level = 4, skipped_test_of = certificate_id FROM users WHERE users.id = user_id AND email LIKE $1", [`%.${run}@lessons.test`]);
    const last = (await send("?level=4", mai)).data;
    assert.equal(lessons.find((one) => one.id === last.next)?.level, 4);

    const { rows } = await db.query("SELECT id FROM lessons WHERE body IS NOT NULL AND NOT EXISTS (SELECT FROM questions WHERE lesson_id = lessons.id) LIMIT 1");
    const empty = [...lessons.filter((one) => !one.ready).slice(0, 1), ...rows]; // not written, or without questions; none when every lesson is full
    for (const { id } of empty) {
      assert.equal((await send(`/${id}`, mai)).status, 404);
      assert.equal((await send(`/${id}/start`, mai, {})).status, 409);
    }
    assert.equal((await send("/abc", mai)).status, 404);
    assert.equal((await send(`/${lesson}`, mai)).data.body.cards[0].word, "because");
  });

  test("each of our questions has four choices with one right answer, or an answer to type, and a reason", async () => {
    const { rows } = await db.query(
      `SELECT lesson_id, bool_and((SELECT count(*) FROM options WHERE question_id = questions.id AND is_correct) = CASE kind WHEN 'choice' THEN 1 ELSE 0 END) AS "oneRight",
         bool_and((SELECT count(*) FROM options WHERE question_id = questions.id) = CASE kind WHEN 'choice' THEN 4 ELSE 0 END AND explanation <> '') AS complete
       FROM questions WHERE source = 'LuckySwan' GROUP BY lesson_id`,
    );
    assert.ok(rows.length >= 4);
    for (const row of rows) assert.ok(row.oneRight && row.complete, `lesson ${row.lesson_id}`);
  });

  test("a sound or picture that does not exist is not found", async () => {
    for (const kind of ["audio", "picture"]) assert.equal((await send(`/${lesson}/${kind}/0`, mai)).status, 404);
  });

  test("practice hides the answers, counts the first one and survives a refresh", async () => {
    const questions = await start(mai);
    assert.doesNotMatch(JSON.stringify(questions), /correct|explanation|accepted/);
    assert.deepEqual([...new Set(questions.map((one) => one.kind))], ["choice", "fill", "write"]);
    const right = await answerTo(questions[0]);
    const reply = await send(`/${lesson}/answer`, mai, await answerTo(questions[0], false));
    assert.equal(reply.data.correct, right.label);
    assert.equal(reply.data.isRight, false);
    assert.ok(reply.data.explanation);
    await send(`/${lesson}/answer`, mai, right); // asked again at the end
    const again = await start(mai);
    assert.deepEqual(again.map((one) => one.id), questions.map((one) => one.id));
    assert.equal(again[0].answered, false);
    assert.equal(again[1].answered, null);

    assert.equal((await send(`/${lesson}/finish`, mai, {})).status, 400);
    assert.equal((await send(`/${lesson}/answer`, mai, { questionId: questions[1].id, label: "Z" })).status, 400);
    assert.equal((await send(`/${lesson}/answer`, mai, { questionId: questions.at(-1)!.id, text: " " })).status, 400);
    assert.equal((await send(`/${lesson}/answer`, mai, { questionId: "x' OR 1=1", label: "A" })).status, 400);
    assert.equal((await send(`/${lesson}/answer`, nam, { questionId: questions[1].id, label: "A" })).status, 409);
    for (const question of questions.slice(1)) await send(`/${lesson}/answer`, mai, await answerTo(question));
    const { next, ...result } = (await send(`/${lesson}/finish`, mai, {})).data;
    assert.deepEqual(result, { right: questions.length - 1, total: questions.length, passed: true, state: "once" });
    assert.ok(next && next !== lesson);
    assert.equal((await send(`/${lesson}/finish`, mai, {})).status, 409);
  });

  test("the flower opens on another day, and only for its owner", async () => {
    assert.equal((await practice(mai, 0)).data.state, "once"); // same day
    await db.query("UPDATE attempts SET submitted_at = submitted_at - interval '1 day' WHERE user_id = (SELECT id FROM users WHERE email = $1)", [`mai.${run}@lessons.test`]);
    assert.equal((await mine(mai)).due, true);
    assert.equal((await send("", mai)).data.next, lesson);
    assert.equal((await practice(mai, 0)).data.state, "known");
    assert.equal((await mine(nam)).state, "new");
  });

  test("too many wrong answers do not count as learned", async () => {
    const first = (await send("?level=2", nam)).data.next; // the level of this lesson
    const { data } = await practice(nam, 3);
    assert.deepEqual(data, { right: data.total - 3, total: data.total, passed: false, state: "new", next: first });
  });
});
