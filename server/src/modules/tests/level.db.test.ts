// Needs a spare database with published papers. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;
type Check = { id: string; done: boolean; level: number; passed: boolean | null; lessons: { id: number }[]; sets: { part: string; text: string | null; questions: { number: number; chosen: string | null; correct: string | null }[] }[] };

describe("the short test with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const run = Date.now();
  const tokens = { mai: randomBytes(32).toString("hex"), nam: randomBytes(32).toString("hex") };

  async function send(path: string, body?: unknown, name: keyof typeof tokens = "mai") {
    const response = await fetch(`${url}/api/${path}`, { headers: { "Content-Type": "application/json", cookie: `session=${tokens[name]}` }, ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }) });
    return { status: response.status, data: await response.json().catch(() => undefined) };
  }
  before(async () => {
    for (const [name, token] of Object.entries(tokens)) {
      await db.query(
        `WITH u AS (INSERT INTO users (email, password_hash, email_verified_at) VALUES ($1, 'x', now()) RETURNING id),
              p AS (INSERT INTO profiles (user_id, display_name, certificate_id) SELECT u.id, 'Mai', certificates.id FROM u, certificates WHERE name = 'TOEIC')
         INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
        [`${name}.${run}@level.test`, hashToken(token)],
      );
    }
  });
  after(async () => {
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@level.test`]);
    await db.end();
  });

  /** Answers every question, right or wrong. */
  async function answerAll({ id, sets }: Check, isRight: boolean, name: keyof typeof tokens = "mai") {
    for (const { number } of sets.flatMap((set) => set.questions)) {
      const { rows } = await db.query("SELECT label FROM quiz_questions JOIN options USING (question_id) WHERE quiz_id = $1 AND position = $2 AND is_correct = $3 LIMIT 1", [id, number, isRight]);
      assert.equal((await send(`tests/level/${id}/answer`, { number, label: rows[0].label }, name)).status, 204);
    }
  }

  test("it hides the answers, keeps what was chosen, and opens Learn at its level", async (context) => {
    const [first, twice]: { status: number; data: Check }[] = await Promise.all([send("tests/level/start", {}), send("tests/level/start", {})]);
    if (first.status === 404) return context.skip("this database has no papers");
    assert.equal(twice.data.id, first.data.id, "a double click gives the same one");
    const { id, sets } = first.data;
    assert.deepEqual(sets.flatMap((set) => set.questions).map((one) => one.number), Array.from({ length: 37 }, (_, index) => index + 1));
    assert.ok(sets.every((set) => set.questions.every((one) => one.correct === null)));
    assert.ok(sets.filter((set) => /[1-4]$/.test(set.part)).every((set) => set.text === null), "the script stays on the server");
    assert.equal((await send("lessons")).status, 403);
    assert.equal((await send(`tests/level/${id}/answer`, { number: 1, label: "A" }, "nam")).status, 409);
    assert.equal((await send(`tests/level/${id}/finish`, {}, "nam")).status, 404);
    assert.equal((await send(`tests/level/${id}/audio/1`, undefined, "nam")).status, 404);
    assert.equal((await send(`tests/level/${id}/answer`, { number: 1, label: "Z" })).status, 400);

    await answerAll(first.data, false);
    await answerAll(first.data, true); // an answer can change
    assert.ok((await send("tests")).data.checkIsOpen);
    assert.ok((await send("tests/level/start", {})).data.sets[0].questions[0].chosen, "it goes on where it stopped");
    const { data } = await send(`tests/level/${id}/finish`, {});
    assert.deepEqual([data.done, data.level, data.passed], [true, 4, null]);
    assert.ok(data.sets[0].questions[0].correct);
    assert.equal((await send(`tests/level/${id}/answer`, { number: 1, label: "A" })).status, 409);
    const { testDone, canLearn } = (await send("auth/me")).data;
    assert.deepEqual([testDone, canLearn], [true, true]);
    const lessons = (await send("lessons")).data;
    assert.deepEqual([lessons.level, lessons.open], [4, 4]);
    assert.deepEqual([(await send("today")).data.progress.level, (await send("today")).data.progress.best], [4, null], "it gives no points");
  });

  test("the next ones open one level at a time, three a day, with new questions, and never take one away", async (context) => {
    const start = async () => (await send("tests/level/start", {}, "nam")) as { status: number; data: Check };
    const finish = async ({ id }: Check) => (await send(`tests/level/${id}/finish`, {}, "nam")).data as Check;
    const wait = (days: number) => db.query("UPDATE quizzes SET finished_at = finished_at - $2 * interval '1 day' FROM users WHERE users.id = user_id AND email = $1", [`nam.${run}@level.test`, days]);
    const drawn = async (id: string) => (await db.query<{ question_id: string }>("SELECT question_id FROM quiz_questions WHERE quiz_id = $1", [id])).rows.map((row) => row.question_id);
    const first = await start();
    if (first.status === 404) return context.skip("this database has no papers");
    await answerAll(first.data, false, "nam");
    assert.equal((await finish(first.data)).level, 1);
    assert.equal((await send("tests", undefined, "nam")).data.nextTry, null);

    const second = await start();
    const old = await drawn(first.data.id);
    assert.ok((await drawn(second.data.id)).every((id) => !old.includes(id)), "no question comes twice");
    await answerAll(second.data, true, "nam");
    const up = await finish(second.data);
    assert.deepEqual([up.level, up.passed, up.lessons], [2, true, []]);
    assert.deepEqual([(await finish(second.data)).level, (await send("lessons", undefined, "nam")).data.open], [2, 2], "handing in twice gives one level");

    const third = await start();
    await answerAll(third.data, false, "nam");
    const same = await finish(third.data);
    assert.deepEqual([same.level, same.passed, same.lessons.length], [2, false, 3]);
    assert.equal((await start()).status, 409, "three a day");
    assert.ok((await send("tests", undefined, "nam")).data.nextTry);
    await wait(1);
    assert.equal((await send("tests", undefined, "nam")).data.nextTry, null);
    await send("tests/skip", {}, "nam");
    assert.equal((await send("lessons", undefined, "nam")).data.open, 2);
    assert.equal((await send("tests/level/start", {})).status, 409, "mai has every level");
  });

  test("an empty paper is not marked: first a warning, then three days without the test", async (context) => {
    const start = async () => (await send("tests/level/start", {}, "nam")) as { status: number; data: Check };
    const kinds = async () => (await send("notices", undefined, "nam")).data.notices.map((one: { kind: string; isNew: boolean }) => `${one.kind} ${one.isNew}`);
    const hour = (await db.query("SELECT extract(hour FROM now() AT TIME ZONE timezone)::int AS hour FROM profiles LIMIT 1")).rows[0].hour;
    if (hour === 23) return context.skip("the day could end during this test");
    const first = await start();
    if (first.status === 404) return context.skip("this database has no papers");
    const { data } = await send(`tests/level/${first.data.id}/finish`, {}, "nam");
    assert.deepEqual(data, { blank: true, nextTry: null }, "no answers, no level");
    await send(`tests/level/${first.data.id}/finish`, {}, "nam");
    assert.deepEqual(await kinds(), ["blank_warning true"], "handing in twice warns once");
    assert.equal((await send("lessons", undefined, "nam")).data.open, 2);
    assert.equal((await send("notices/read", {}, "nam")).status, 204);
    assert.deepEqual(await kinds(), ["blank_warning false"]);
    assert.deepEqual((await send("notices")).data.notices, [], "only for its owner");

    const second = await start();
    assert.ok((await send(`tests/level/${second.data.id}/finish`, {}, "nam")).data.nextTry);
    assert.deepEqual(await kinds(), ["blank_ban true", "blank_warning false"]);
    const goBack = (days: number) => db.query("UPDATE notices SET created_at = notices.created_at - $2 * interval '1 day' FROM users WHERE users.id = user_id AND email = $1", [`nam.${run}@level.test`, days]);
    await goBack(2);
    assert.equal((await start()).status, 409, "still closed");
    await goBack(1);
    const third = await start();
    assert.equal(third.status, 200);
    assert.ok((await send(`tests/level/${third.data.id}/finish`, {}, "nam")).data.nextTry, "the third test of this day");
    assert.equal((await kinds())[0], "blank_warning true", "after the three days it starts over");
  });
});
