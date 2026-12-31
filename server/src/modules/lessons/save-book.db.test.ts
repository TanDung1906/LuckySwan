// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { after, describe, test } from "node:test";
import type { BookQuestion } from "./book-file.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("saving a book", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  process.env.DATABASE_URL = databaseUrl;
  const { db } = await import("../../database/pool.js");
  const { saveBook } = await import("./save-book.js");
  const book = `Book ${Date.now()}`;
  const question: BookQuestion = {
    number: "U1", part: 5, stage: 3, lesson: "Verbs", kind: "choice", prompt: "It is _____ cold.", choices: ["a", "b", "c", "d"], answer: "D", accepted: [], explanation: "Why",
  };
  const saved = async () =>
    (await db.query("SELECT prompt, visibility, status, (SELECT string_agg(label || content || is_correct, ' ' ORDER BY label) FROM options WHERE question_id = questions.id) AS choices FROM questions WHERE source LIKE $1", [`${book}%`])).rows;

  after(async () => {
    await db.query("DELETE FROM questions WHERE source LIKE $1", [`${book}%`]);
    await db.end();
  });

  test("saves private questions, and a second run corrects them", async () => {
    assert.equal(await saveBook(book, [question]), 1);
    assert.equal(await saveBook(book, [{ ...question, prompt: "It was _____ cold.", answer: "A" }]), 0);
    assert.deepEqual(await saved(), [{ prompt: "It was _____ cold.", visibility: "private", status: "reviewed", choices: "Aatrue Bbfalse Ccfalse Ddfalse" }]);
  });

  test("hides a question that left the file, and brings it back", async () => {
    await saveBook(book, [{ ...question, number: "U9" }]);
    assert.deepEqual((await saved()).map(({ status }) => status).sort(), ["draft", "reviewed"]);
    await saveBook(book, [question]);
    assert.equal((await db.query("SELECT status FROM questions WHERE source = $1", [`${book} U1`])).rows[0].status, "reviewed");
    await db.query("DELETE FROM questions WHERE source = $1", [`${book} U9`]);
  });

  test("questions of one set share a text, also after a second run", async () => {
    const set = { key: "1", text: "Dear Ann" };
    const two = ["S1", "S2"].map((number) => ({ ...question, number, set }));
    await saveBook(book, two);
    assert.equal(await saveBook(book, two.map((one) => ({ ...one, set: { ...set, text: "Dear Bo" } }))), 0);
    const { rows } = await db.query("SELECT count(DISTINCT passage_id)::int AS total, min(content) AS text FROM questions JOIN passages ON passages.id = passage_id WHERE source LIKE $1", [`${book} S%`]);
    assert.deepEqual(rows, [{ total: 1, text: "Dear Bo" }]);
    await db.query("WITH gone AS (DELETE FROM questions WHERE source LIKE $1 RETURNING passage_id) DELETE FROM passages WHERE id IN (SELECT passage_id FROM gone)", [`${book} S%`]);
  });

  test("saves nothing when one lesson does not exist", async () => {
    await assert.rejects(saveBook(book, [{ ...question, number: "U2" }, { ...question, number: "U3", lesson: "Cooking" }]), /no lesson "Cooking"/);
    assert.equal((await saved()).length, 1);
  });
});
