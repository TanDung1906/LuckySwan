// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;
type Word = { id: number; word: string; example: string };

describe("words with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const email = `mai.${Date.now()}@words.test`;
  const token = randomBytes(32).toString("hex");

  const get = async (more = "") => (await fetch(`${url}/api/words${more}`, { headers: { cookie: `session=${token}` } })).json() as Promise<{ learned: number; known: number; due: Word[]; fresh: Word[] }>;
  async function answer(body: unknown) {
    const response = await fetch(`${url}/api/words/answer`, { method: "POST", headers: { "Content-Type": "application/json", cookie: `session=${token}` }, body: JSON.stringify(body) });
    return { status: response.status, data: await response.json() };
  }
  /** Moves the learner's words into the past, as if days went by. */
  const wait = (days: number) => db.query("UPDATE user_words SET started_on = started_on - $2::int, due_on = due_on - $2::int WHERE user_id = (SELECT id FROM users WHERE email = $1)", [email, days]);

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

  test("twelve new words a day, reviews when they are due, more only when asked", async () => {
    assert.equal((await fetch(`${url}/api/words`)).status, 401);
    const { fresh } = await get();
    assert.equal(fresh.length, 12);
    assert.ok(fresh.every(({ word, example }) => example.toLowerCase().includes(word)));
    const [first, second, ...rest] = fresh;

    assert.deepEqual((await answer({ wordId: first.id, text: "no idea" })).data, { isRight: false, correct: first.word });
    assert.equal((await answer({ wordId: first.id, text: first.word })).data.isRight, true); // the second try of the day does not count
    assert.equal((await answer({ wordId: second.id, text: ` ${second.word.toUpperCase()}.` })).data.isRight, true);
    let today = await get();
    assert.deepEqual([today.fresh.length, today.due.length, today.learned], [10, 0, 2]);
    for (const { id, word } of rest) await answer({ wordId: id, text: word });
    assert.equal((await get()).fresh.length, 0);
    assert.equal((await get("?more=1")).fresh.length, 12);

    await wait(1);
    today = await get();
    assert.deepEqual([today.fresh.length, today.due.length, today.known], [12, 12, 0]);
    for (const { id, word } of today.due) await answer({ wordId: id, text: word });
    today = await get();
    assert.deepEqual([today.due.length, today.known], [0, 11]); // the one that was wrong is a day behind
    await wait(1);
    assert.deepEqual((await get()).due.map(({ id }) => id), [first.id]);
    await wait(2);
    assert.equal((await get()).due.length, 12);
  });

  test("an answer that makes no sense is refused", async () => {
    for (const body of [{}, { wordId: "1", text: "a" }, { wordId: 1.5, text: "a" }, { wordId: 1, text: "a".repeat(301) }]) assert.equal((await answer(body)).status, 400);
    assert.equal((await answer({ wordId: 2 ** 31 - 1, text: "a" })).status, 404);
  });
});
