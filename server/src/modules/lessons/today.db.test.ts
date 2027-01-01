// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";
import { bigReview } from "./plan.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("the plan of a day with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const { finishExam } = await import("../../testing/finish-exam.js");
  const email = `mai.${Date.now()}@today.test`;
  const token = randomBytes(32).toString("hex");
  const user = "(SELECT id FROM users WHERE email = $1)";

  async function send(path: string, body?: unknown) {
    const response = await fetch(`${url}/api/${path}`, { headers: { "Content-Type": "application/json", cookie: `session=${token}` }, ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }) });
    return { status: response.status, data: await response.json().catch(() => undefined) };
  }
  const today = async () => (await send("today")).data;

  before(async () => {
    await db.query(
      `WITH u AS (INSERT INTO users (email, password_hash, email_verified_at) VALUES ($1, 'x', now()) RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name, certificate_id) SELECT u.id, 'Mai', certificates.id FROM u, certificates WHERE name = 'TOEIC')
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
      [email, hashToken(token)],
    );
  });
  after(async () => {
    await db.query("DELETE FROM users WHERE email = $1", [email]);
    await db.end();
  });

  test("nothing opens before the first test, unless it is skipped", async () => {
    for (const path of ["today", "lessons", "words", "words/topics/1"]) assert.equal((await send(path)).status, 403, path);
    assert.equal((await send("today/review", {})).status, 403);
    assert.equal((await send("auth/me")).data.testDone, false);
    assert.equal((await send("tests")).status, 200);
    assert.equal((await send("tests/skip", {})).status, 204);
    const { testDone, canLearn } = (await send("auth/me")).data;
    assert.deepEqual([testDone, canLearn], [false, true]);
    const { level, open, next, lessons } = (await send("lessons?level=3")).data;
    assert.deepEqual([level, open, next], [1, 1, lessons.find((lesson: { ready: boolean }) => lesson.ready).id], "from the first lesson, and higher levels wait");
    const started = await today();
    assert.deepEqual([started.lesson.id, started.progress.level, started.progress.best], [next, 1, null]);
    await db.query(`UPDATE profiles SET skipped_test_of = NULL WHERE user_id = ${user}`, [email]);
    assert.equal((await send("today")).status, 403);
    await finishExam(email);
    assert.equal((await send("auth/me")).data.testDone, true);
  });

  test("a day has new words and a new lesson, and the next one starts with the old ones", async () => {
    const first = await today();
    assert.deepEqual(first.review, { kind: "day", waits: false, done: false });
    const { words } = (await send("words/topics/1")).data;
    assert.deepEqual([first.words.number, first.words.total, first.words.left, first.lesson.done], [1, words.length, words.length, false]);
    assert.deepEqual([first.progress.studied, first.progress.done], [[], []]);
    assert.ok(first.progress.best.id && first.progress.best.total > 0 && first.progress.best.more === 0);
    assert.deepEqual((await send("today/review", {})).data, { lessons: [], words: [], missed: null });

    for (const { id, word } of words) await send("words/answer", { wordId: id, text: word });
    const { progress } = await today();
    assert.deepEqual([progress.studied, progress.done], [[progress.today], []], "words alone do not finish a day");
    const practice = async (isRight: boolean) => {
      const { questions } = (await send(`lessons/${first.lesson.id}/start`, {})).data;
      for (const { id, kind } of questions) {
        const { rows: [{ typed, label }] } = await db.query("SELECT accepted[1] AS typed, (SELECT label FROM options WHERE question_id = questions.id AND is_correct) AS label FROM questions WHERE id = $1", [id]);
        await send(`lessons/${first.lesson.id}/answer`, { questionId: id, ...(kind === "choice" ? { label: isRight ? label : label === "A" ? "B" : "A" } : { text: isRight ? typed : "no idea" }) });
      }
      return send(`lessons/${first.lesson.id}/finish`, {});
    };
    await practice(false);
    const failed = await today();
    assert.deepEqual([failed.lesson, failed.quiz, failed.progress.done], [first.lesson, null, []], "a lesson that went badly is still to learn");
    await db.query(`UPDATE attempts SET submitted_at = submitted_at - interval '1 day' WHERE lesson_id IS NOT NULL AND user_id = ${user}`, [email]);
    await practice(true); // on the next day it counts as the lesson of that day
    const later = await today();
    assert.deepEqual([later.words.left, later.lesson, later.progress.words], [0, { ...first.lesson, done: true }, words.length]);
    assert.deepEqual(later.progress.done, [progress.today]);

    // A day goes by.
    await db.query(`UPDATE user_words SET started_on = started_on - 1, learned_on = learned_on - 1, due_on = due_on - 1 WHERE user_id = ${user}`, [email]);
    await db.query(`UPDATE attempts SET submitted_at = submitted_at - interval '1 day' WHERE lesson_id IS NOT NULL AND user_id = ${user}`, [email]);
    const { rows } = await db.query<{ day: number }>(`SELECT (now() AT TIME ZONE timezone)::date - date '2000-01-01' AS day FROM profiles WHERE user_id = ${user}`, [email]);
    const big = bigReview(rows[0].day);
    const isBig = big !== null && rows[0].day - 1 >= big.from; // this test also runs on a weekend
    const next = await today();
    assert.deepEqual(next.review, { kind: isBig ? big.kind : "day", waits: true, done: false });
    assert.equal(next.words?.number, isBig ? undefined : 2);
    const review = (await send("today/review", {})).data;
    assert.equal(review.words.length, words.length);
    assert.doesNotMatch(JSON.stringify(review.lessons), /"correct"|accepted/);
    assert.equal((await send("today/review/finish", {})).status, 204);
    const end = await today();
    assert.deepEqual([end.review, end.words?.number], [{ ...next.review, waits: false, done: true }, next.words?.number]);
  });
});
