// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";
import { storage } from "../../shared/storage.js";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("practice and exams with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const run = Date.now();
  const book = `practice ${run}`;
  const ids: Record<string, number> = {};

  before(async () => {
    await mkdir(join(storage, book), { recursive: true });
    await writeFile(join(storage, book, "a.mp3"), "sound");
    const { rows } = await db.query<{ id: number }>(
      "INSERT INTO books (certificate_id, name, folder, reading_file, key_file, state) SELECT id, $1, $1, 'a', 'b', 'ready' FROM certificates WHERE name = 'TOEIC' RETURNING id",
      [book],
    );
    const papers = { listening: [["Part 1", 1, "a"], ["Part 3", 32, "b"], ["Part 3", 33, "b"]], reading: [["Part 5", 101, ""], ["Part 5", 102, ""], ["Part 7", 147, "c"]], hidden: [["Part 5", 101, ""]] } as const;
    for (const [name, questions] of Object.entries(papers)) {
      const { rows: tests } = await db.query<{ id: number }>(
        "INSERT INTO tests (certificate_id, title, book_id, number, section, state) SELECT certificate_id, $2, id, $3, $4, $5 FROM books WHERE id = $1 RETURNING id",
        [rows[0].id, `${book} ${name}`, name === "hidden" ? 2 : 1, name === "listening" ? name : "reading", name === "hidden" ? "review" : "published"],
      );
      ids[name] = tests[0].id;
      const passages: Record<string, string> = {};
      for (const [part, position, passage] of questions) {
        if (passage) passages[passage] ??= (await db.query("INSERT INTO passages (content, audio_path) VALUES ($1, $2) RETURNING id", [`secret text ${passage}`, passage === "c" ? null : `${book}/a.mp3`])).rows[0].id;
        const { rows: added } = await db.query(
          "INSERT INTO questions (part_id, prompt, source, explanation, passage_id) SELECT id, 'Zz prompt', $2, 'secret reason', $3 FROM parts WHERE name = $1 RETURNING id",
          [part, book, passages[passage] ?? null],
        );
        await db.query("INSERT INTO options (question_id, label, content, is_correct) SELECT $1, label, 'choice ' || label, label = 'A' FROM unnest(ARRAY['A','B','C','D']) AS label", [added[0].id]);
        await db.query("INSERT INTO test_questions (test_id, question_id, position) VALUES ($1, $2, $3)", [tests[0].id, added[0].id, position]);
      }
    }
  });
  after(async () => {
    await rm(join(storage, book), { recursive: true, force: true });
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@practice.test`]);
    await db.query("DELETE FROM books WHERE name = $1", [book]);
    await db.query("WITH gone AS (DELETE FROM questions WHERE source = $1 RETURNING passage_id) DELETE FROM passages WHERE id IN (SELECT passage_id FROM gone)", [book]).catch(() => {});
    await db.end();
  });

  async function signedIn(name: string, certificate: string | null = "TOEIC") {
    const token = randomBytes(32).toString("hex");
    await db.query(
      `WITH u AS (INSERT INTO users (email, password_hash) VALUES ($1, 'x') RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name, certificate_id) SELECT id, 'Test', (SELECT id FROM certificates WHERE name = $3) FROM u)
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
      [`${name}.${run}@practice.test`, hashToken(token), certificate],
    );
    return async (path: string, body?: unknown) => {
      const response = await fetch(`${url}/api/tests${path}`, {
        headers: { cookie: `session=${token}`, "Content-Type": "application/json" },
        ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }),
      });
      const text = await response.text();
      return { status: response.status, text, data: text.startsWith("{") ? JSON.parse(text) : undefined };
    };
  }
  const own = (data: { tests: { id: number; book: string }[] }) => data.tests.filter((paper) => paper.book === book);

  test("shows only published papers of the user's certificate", async () => {
    assert.equal((await fetch(`${url}/api/tests`)).status, 401);
    assert.deepEqual((await (await signedIn("none", null))("")).data.tests, []);
    const send = await signedIn("list");
    const papers = own((await send("")).data);
    assert.deepEqual(papers.map((paper) => paper.id).sort(), [ids.listening, ids.reading].sort());
    assert.equal((await send(`/${ids.hidden}/start`, {})).status, 404);
    assert.equal((await send(`/${ids.reading}/start`, { part: "Part 1" })).status, 404, "this paper has no Part 1");
    for (const part of [1, "Part 9", ["Part 5"], "x"]) assert.equal((await send(`/${ids.reading}/start`, { part })).status, 400);
    for (const id of ["0", "abc", "99999999999999"]) assert.equal((await send(`/${id}/start`, {})).status, 404, id);
  });

  test("practice shows each answer at once, and an answer counts once", async () => {
    const send = await signedIn("practice");
    const { data } = await send(`/${ids.reading}/start`, { part: "Part 5" });
    assert.equal((await send(`/${ids.reading}/start`, { part: "Part 5" })).data.id, data.id, "open work goes on");
    const path = `/attempts/${data.id}`;
    const start = await send(path);
    assert.deepEqual(start.data.sets.map((set: { questions: { number: number }[] }) => set.questions.map((question) => question.number)), [[101, 102]]);
    assert.ok(!start.text.includes("secret"), "nothing before the answer");
    assert.equal(start.data.sets[0].questions[0].correct, null);

    const { data: set } = await send(`${path}/answer`, { number: 101, label: "B" });
    assert.deepEqual([set.questions[0].chosen, set.questions[0].correct, set.questions[0].explanation], ["B", "A", "secret reason"]);
    assert.deepEqual([set.questions[1].correct, set.questions[1].explanation], [null, null]);
    assert.equal((await send(`${path}/answer`, { number: 101, label: "A" })).status, 409, "no second try");
    assert.equal((await send(`${path}/answer`, { number: 147, label: "A" })).status, 409, "another part");
    assert.equal((await send(`${path}/answer`, { number: 102, label: "A" })).status, 200);
    assert.equal((await send(`${path}/finish`, {})).status, 204);
    const paper = own((await send("")).data).find((one) => one.id === ids.reading) as unknown as { parts: { last: unknown; open: boolean }[] };
    assert.deepEqual([paper.parts[0].last, paper.parts[0].open], [{ id: data.id, correct: 1, score: null }, false]);
    assert.notEqual((await send(`/${ids.reading}/start`, { part: "Part 5" })).data.id, data.id, "again is new work");
  });

  test("an exam hides everything until the end", async () => {
    const send = await signedIn("exam");
    const starts = await Promise.all([send(`/${ids.listening}/start`, {}), send(`/${ids.listening}/start`, {})]);
    assert.equal(starts[0].data.id, starts[1].data.id, "a double click starts one exam");
    const path = `/attempts/${starts[0].data.id}`;
    const { data, text } = await send(path);
    assert.ok(!text.includes("secret"));
    assert.equal(data.otherId, ids.reading);
    assert.deepEqual([data.sets[0].questions[0].prompt, data.sets[0].questions[0].choices[0]], [null, { label: "A", content: null }], "Part 1 is only heard");
    assert.equal(data.sets[1].questions[0].choices[0].content, "choice A");
    assert.equal((await send(`${path}/audio/1`)).text, "sound");
    assert.equal((await send(`${path}/audio/2`)).status, 404);

    assert.equal((await send(`${path}/answer`, { number: 1, label: "B" })).status, 204);
    assert.equal((await send(`${path}/answer`, { number: 1, label: "A" })).status, 204, "can change");
    assert.equal((await send(`${path}/answer`, { number: 33, label: "C" })).text, "", "no hint");
    await send(`${path}/position`, { number: 32 });
    await send(`${path}/position`, { number: 1 });
    assert.equal((await send(path)).data.reached, 32, "the sound never goes back");
    assert.equal((await send(`${path}/finish`, {})).status, 204);
    assert.equal((await send(`${path}/answer`, { number: 32, label: "A" })).status, 409);
    const after = (await send(path)).data;
    assert.deepEqual([after.done, after.score, after.sets[1].text, after.sets[0].questions[0].correct], [true, 165, "secret text b", "A"]);
  });

  test("closes a Reading exam after 75 minutes, and nobody opens the work of others", async () => {
    const send = await signedIn("late");
    const { data } = await send(`/${ids.reading}/start`, {});
    const path = `/attempts/${data.id}`;
    const left = (await send(path)).data.secondsLeft;
    assert.ok(left > 4490 && left <= 4500);
    await db.query("UPDATE attempts SET started_at = now() - interval '77 minutes' WHERE id = $1", [data.id]);
    assert.equal((await send(path)).data.secondsLeft, 0);
    assert.equal((await send(`${path}/answer`, { number: 101, label: "A" })).status, 409);

    const other = await signedIn("other");
    for (const [route, body] of [["", undefined], ["/audio/1", undefined], ["/picture/1", undefined], ["/answer", { number: 101, label: "A" }], ["/position", { number: 1 }], ["/finish", {}]] as const) {
      assert.equal((await other(path + route, body)).status, 404, route);
    }
    for (const body of [{}, { number: "101", label: "A" }, { number: 101, label: "E" }, { number: 101, label: ["A"] }]) assert.equal((await send(`${path}/answer`, body)).status, 400);
    await db.query("UPDATE tests SET state = 'review' WHERE id = $1", [ids.reading]);
    assert.equal((await send(path)).status, 404, "taken back by an admin");
    await db.query("UPDATE tests SET state = 'published' WHERE id = $1", [ids.reading]);
  });
});
