// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";
import type { BookQuestion } from "./book-file.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("lessons for the admin", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const { saveBook } = await import("./save-book.js");
  const run = Date.now();
  const book = `Manage ${run}`;
  const base: BookQuestion = { number: "C", part: 5, stage: 3, lesson: "Verbs", kind: "choice", prompt: "It is _____ cold.", choices: ["a", "b", "c", "d"], answer: "D", accepted: [], explanation: "Why" };
  const questions: BookQuestion[] = [
    base,
    { ...base, number: "F", kind: "fill", choices: [], answer: null, accepted: ["goes"] } as BookQuestion,
    { ...base, number: "T1", set: { key: "1", text: "Dear Ann" } },
    { ...base, number: "T2", set: { key: "1", text: "Dear Ann" } },
  ];
  let admin = "";
  let learner = "";
  const id: Record<string, string> = {};

  async function signedIn(role: string) {
    const token = randomBytes(32).toString("hex");
    await db.query(
      `WITH u AS (INSERT INTO users (email, password_hash, role, email_verified_at) VALUES ($1, 'x', $3, now()) RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name) SELECT id, 'Test' FROM u)
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
      [`${role}.${run}@manage.test`, hashToken(token), role],
    );
    return `session=${token}`;
  }
  async function send(path: string, cookie = admin, body?: unknown) {
    const response = await fetch(`${url}/api/admin/${path}`, { headers: { "Content-Type": "application/json", cookie }, ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }) });
    return { status: response.status, data: await response.json().catch(() => undefined) };
  }
  const lessonId = async () => (await db.query("SELECT lesson_id FROM questions WHERE id = $1", [id.C])).rows[0].lesson_id;
  const find = async (number: string) => (await send(`lessons/${await lessonId()}`)).data.questions.find((one: { id: string }) => one.id === id[number]);
  const good = { prompt: "It was _____ cold.", choices: ["very", "b", "c", "d"], correct: "A", accepted: [], explanation: "New" };

  before(async () => {
    [admin, learner] = [await signedIn("admin"), await signedIn("user")];
    await saveBook(book, questions);
    const { rows } = await db.query("SELECT id, source FROM questions WHERE starts_with(source, $1)", [`${book} `]);
    for (const row of rows) id[row.source.slice(book.length + 1)] = row.id;
  });
  after(async () => {
    await db.query("DELETE FROM logs WHERE user_id IN (SELECT id FROM users WHERE email LIKE $1)", [`%.${run}@manage.test`]);
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@manage.test`]);
    await db.query("WITH gone AS (DELETE FROM questions WHERE starts_with(source, $1) RETURNING passage_id) DELETE FROM passages WHERE id IN (SELECT passage_id FROM gone)", [`${book} `]);
    await db.end();
  });

  test("refuses visitors and learners", async () => {
    for (const [path, body] of [["lessons", undefined], ["lessons/1", undefined], [`lesson-questions/${id.C}`, good], [`lesson-questions/${id.C}/hide`, {}], [`lesson-questions/${id.C}/show`, {}]] as const) {
      assert.equal((await send(path, "", body)).status, 401, path);
      assert.equal((await send(path, learner, body)).status, 403, path);
    }
  });

  test("counts the shown and the hidden questions", async () => {
    const count = async () => (await send("lessons")).data.lessons.find((one: { title: string }) => one.title === "Verbs");
    const old = await count();
    assert.equal(old.total, old.choice + old.fill + old.write);
    assert.equal((await send(`lesson-questions/${id.C}/hide`, admin, {})).status, 204);
    const now = await count();
    assert.deepEqual([now.total, now.hidden], [old.total - 1, old.hidden + 1]);
    assert.equal((await find("C")).isHidden, true);
    assert.equal((await send(`lesson-questions/${id.C}/show`, admin, {})).status, 204);
    assert.deepEqual(await count(), old);
  });

  test("saves a corrected question, and says what is missing", async () => {
    for (const bad of [{ prompt: "" }, { explanation: " " }, { choices: ["a", "b", "c"] }, { choices: ["a", "b", "c", ""] }, { correct: "E" }, { prompt: 5 }]) {
      assert.equal((await send(`lesson-questions/${id.C}`, admin, { ...good, ...bad })).status, 400, JSON.stringify(bad));
    }
    assert.equal((await send(`lesson-questions/${id.C}`, admin, good)).status, 204);
    const saved = await find("C");
    assert.deepEqual([saved.prompt, saved.correct, saved.choices[0].content, saved.explanation], ["It was _____ cold.", "A", "very", "New"]);
    assert.equal((await send(`lesson-questions/${id.F}`, admin, { ...good, accepted: [] })).status, 400);
    assert.equal((await send(`lesson-questions/${id.F}`, admin, { ...good, accepted: [" went ", "did go"] })).status, 204);
    assert.deepEqual((await find("F")).accepted, ["went", "did go"]);
    assert.equal((await send("lesson-questions/999999999999", admin, good)).status, 404);
  });

  test("two questions share one text", async () => {
    assert.equal((await send(`lesson-questions/${id.T1}`, admin, { ...good, passage: "" })).status, 400);
    assert.equal((await send(`lesson-questions/${id.T1}`, admin, { ...good, passage: "Dear Bo" })).status, 204);
    const other = await find("T2");
    assert.deepEqual([other.passage, other.sharedBy, other.prompt], ["Dear Bo", 2, base.prompt]);
  });

  test("a new import of the book keeps what the admin did", async () => {
    await send(`lesson-questions/${id.F}/hide`, admin, {});
    await saveBook(book, questions.map((one) => ({ ...one, explanation: "From the file" })));
    assert.deepEqual([(await find("C")).prompt, (await find("C")).correct], ["It was _____ cold.", "A"]);
    assert.equal((await find("F")).isHidden, true);
    assert.deepEqual([(await find("T2")).passage, (await find("T2")).explanation], ["Dear Bo", "From the file"]);
  });

  test("the last question of a lesson cannot be hidden", async () => {
    const { rows } = await db.query("INSERT INTO lessons (certificate_id, level, stage, position, title, group_name) SELECT certificate_id, 1, 0, 9999, $1, group_name FROM lessons WHERE id = $2 RETURNING id", [book, await lessonId()]);
    const old = await lessonId();
    await db.query("UPDATE questions SET lesson_id = $1 WHERE id = $2", [rows[0].id, id.C]);
    assert.equal((await send(`lesson-questions/${id.C}/hide`, admin, {})).status, 409);
    await db.query("UPDATE questions SET lesson_id = $1 WHERE id = $2", [old, id.C]);
    await db.query("DELETE FROM lessons WHERE id = $1", [rows[0].id]);
  });
});
