// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;
type Word = { id: number; word: string; meaning: string; example: string; learned: boolean };
type Topic = { number: number; total: number; learned: number; known: number; isToday: boolean };

describe("words with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const { finishExam } = await import("../../testing/finish-exam.js");
  const email = `mai.${Date.now()}@words.test`;
  const token = randomBytes(32).toString("hex");

  const get = async <T>(path = "") => (await fetch(`${url}/api/words${path}`, { headers: { cookie: `session=${token}` } })).json() as Promise<T>;
  const getTopic = (number: number) => get<Topic & { words: Word[] }>(`/topics/${number}`);
  const getAll = () => get<{ topics: Topic[]; today: number; due: number }>();
  const stepOf = async (id: number) => (await db.query("SELECT step FROM user_words WHERE word_id = $1 AND user_id = (SELECT id FROM users WHERE email = $2)", [id, email])).rows[0]?.step;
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
    await finishExam(email);
  });
  after(async () => {
    await db.query("DELETE FROM users WHERE email = $1", [email]);
    await db.end();
  });

  test("one topic a day, and each word comes back when it is due", async () => {
    assert.equal((await fetch(`${url}/api/words`)).status, 401);
    let { topics, today } = await getAll();
    assert.equal(today, 1);
    assert.ok(topics.length === 40 && topics.every((one, index) => one.number === index + 1 && one.learned === 0));
    const { words } = await getTopic(1);
    assert.equal(words.length, topics[0].total);
    assert.ok(words.every(({ word, example, learned }) => example.toLowerCase().includes(word) && !learned));
    assert.equal((await fetch(`${url}/api/words/topics/999`, { headers: { cookie: `session=${token}` } })).status, 404);
    const [first, second, ...rest] = words;

    assert.deepEqual((await answer({ wordId: first.id, text: "no idea" })).data, { isRight: false, correct: first.word });
    assert.ok((await getTopic(1)).words.every(({ learned }) => !learned), "a wrong word is not learned yet");
    assert.equal((await answer({ wordId: first.id, text: first.word })).data.isRight, true); // the second try of the day does not count
    assert.equal(await stepOf(first.id), 0);
    assert.equal((await answer({ wordId: second.id, text: ` ${second.word.toUpperCase()}.` })).data.isRight, true);
    assert.equal((await getTopic(1)).words.filter(({ learned }) => learned).length, 2);
    for (const { id, word } of rest) await answer({ wordId: id, text: word });
    ({ topics, today } = await getAll());
    assert.deepEqual([today, topics[0].learned, topics[0].isToday, topics[0].known], [1, words.length, true, 0]);

    const hidden = await db.query("INSERT INTO user_words (user_id, word_id, step, started_on, due_on) SELECT users.id, words.id, 0, current_date - 1, current_date - 1 FROM users, words WHERE email = $1 AND is_hidden RETURNING word_id", [email]);
    assert.ok(hidden.rowCount! > 0);
    assert.deepEqual((await getAll()).topics, topics, "a hidden word changes nothing, also when it was learned");
    await wait(1);
    assert.deepEqual([(await getAll()).today, (await getAll()).due], [2, words.length]);
    await db.query("INSERT INTO user_reviews (user_id, done_on, kind) SELECT user_id, (now() AT TIME ZONE timezone)::date, 'day' FROM profiles JOIN users ON users.id = user_id WHERE email = $1", [email]);
    assert.equal((await getAll()).due, 0, "after the review of the day the rest waits");
    for (const { id, word } of words) await answer({ wordId: id, text: word });
    assert.equal((await getAll()).topics[0].known, words.length - 1); // the one that was wrong is a day behind
    const find = async (text: string) => (await get<{ words: { id: number; number: number; state: string }[] }>(`/find?text=${encodeURIComponent(text)}`)).words;
    assert.deepEqual((await find(second.word.toUpperCase())).map(({ id, number, state }) => [id, number, state])[0], [second.id, 1, "known"]);
    assert.ok((await find(second.meaning)).some(({ id }) => id === second.id), "by its meaning");
    assert.deepEqual([await find("%"), await find(" "), await find("zzzz"), await find("disseminate")], [[], [], [], []]);
    const step = await stepOf(second.id);
    await answer({ wordId: second.id, text: second.word });
    assert.equal(await stepOf(second.id), step, "right before it is due changes nothing");
    await answer({ wordId: second.id, text: "no idea" });
    assert.equal(await stepOf(second.id), 0, "wrong before it is due brings it back");
    assert.equal((await find(second.word))[0].state, "known", "a mistake does not take it away");
  });

  test("the voice is remembered, and only sounds we have are sent", async () => {
    const headers = { "Content-Type": "application/json", cookie: `session=${token}` };
    const choose = async (accent: unknown) => (await fetch(`${url}/api/words/accent`, { method: "POST", headers, body: JSON.stringify({ accent }) })).status;
    const me = async () => (await (await fetch(`${url}/api/auth/me`, { headers })).json()).accent;
    assert.equal(await me(), "us");
    assert.equal(await choose("uk"), 204);
    assert.equal(await me(), "uk");
    for (const accent of ["au", null, ["us"]]) assert.equal(await choose(accent), 400);
    for (const path of ["999999999/word/us", "1/word/au", "1/other/us", "..%2F1/word/us"]) assert.equal((await fetch(`${url}/api/words/${path}`, { headers })).status, 404, path);
  });

  test("an answer that makes no sense is refused", async () => {
    for (const body of [{}, { wordId: "1", text: "a" }, { wordId: 1.5, text: "a" }, { wordId: 1, text: "a".repeat(301) }]) assert.equal((await answer(body)).status, 400);
    assert.equal((await answer({ wordId: 2 ** 31 - 1, text: "a" })).status, 404);
  });
});
