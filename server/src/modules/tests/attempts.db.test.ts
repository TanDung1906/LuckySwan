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
  type Send = Awaited<ReturnType<typeof signedIn>>;
  /** Only the two papers of this test can be drawn: the learner has seen every other one. */
  async function signedInHere(name: string) {
    const send = await signedIn(name);
    await db.query(
      `INSERT INTO attempts (user_id, test_id, submitted_at) SELECT users.id, tests.id, now() FROM users, tests
       WHERE email = $1 AND state = 'published' AND tests.id <> ALL ($2)`,
      [`${name}.${run}@practice.test`, [ids.listening, ids.reading]],
    );
    return send;
  }
  const next = async (send: Send, id: string) => (await send(`/attempts/${id}/finish`, {})).data.next as string | null;

  test("needs a signed-in user with a certificate that has papers", async () => {
    assert.equal((await fetch(`${url}/api/tests`)).status, 401);
    const none = await signedIn("none", null);
    assert.deepEqual((await none("")).data, { ready: false, learned: false, allLearned: false, level: null, nextTry: null, open: null, checkIsOpen: false, scores: [] });
    assert.equal((await none("/start", {})).status, 404);
    assert.equal((await (await signedIn("list"))("")).data.ready, true);
  });

  test("draws a paper of each kind that the learner has not seen, from two tests when it can", async () => {
    const { rows } = await db.query<{ total: number }>("SELECT count(DISTINCT (book_id, number))::int AS total FROM tests WHERE state = 'published'");
    for (const name of ["draw1", "draw2", "draw3"]) {
      const send = await signedIn(name);
      const { data } = await send("/start", {});
      assert.equal(data.section, "listening");
      const { rows: [drawn] } = await db.query("SELECT a.section AS one, b.section AS two, (a.book_id, a.number) = (b.book_id, b.number) AS same FROM attempts JOIN tests a ON a.id = test_id JOIN tests b ON b.id = next_test_id WHERE attempts.id = $1", [data.id]);
      assert.deepEqual(drawn, { one: "listening", two: "reading", same: rows[0].total === 1 });
    }
  });

  test("goes from Listening to Reading to one result, and hides every answer until then", async () => {
    const send = await signedInHere("exam");
    const starts = await Promise.all([send("/start", {}), send("/start", {})]);
    assert.equal(starts[0].data.id, starts[1].data.id, "a double click starts one exam");
    const { id } = starts[0].data;
    const path = `/attempts/${id}`;
    const { data, text } = await send(path);
    assert.ok(!text.includes("secret"));
    assert.deepEqual([data.otherId, data.secondsLeft, data.goesOn, data.done], [null, null, false, false]);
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

    const [reading, again] = await Promise.all([next(send, id), next(send, id)]);
    assert.ok(reading);
    assert.equal(again ?? (await next(send, id)), reading, "handing in twice starts one Reading half");
    assert.deepEqual((await send("")).data.open, { id: reading, section: "reading" });
    assert.equal((await send("/start", {})).data.id, reading, "an open exam goes on");
    assert.equal((await send(`${path}/answer`, { number: 32, label: "A" })).status, 409);
    const between = await send(path);
    assert.ok(!between.text.includes("secret"), "Listening stays closed while Reading is open");
    assert.deepEqual([between.data.goesOn, between.data.otherId], [true, reading]);

    const second = `/attempts/${reading}`;
    const { secondsLeft } = (await send(second)).data;
    assert.ok(secondsLeft > 4490 && secondsLeft <= 4500);
    for (const number of [101, 102, 147]) await send(`${second}/answer`, { number, label: "A" });
    assert.equal(await next(send, reading), null);

    const [listened, read] = [(await send(path)).data, (await send(second)).data];
    assert.deepEqual([listened.done, listened.sets[1].text, listened.sets[0].questions[0].correct], [true, "secret text b", "A"]);
    assert.deepEqual([read.score.listening, read.score.reading, read.score.id, listened.score.id], [165, 495, reading, reading]);
    const list = (await send("")).data;
    assert.deepEqual([list.open, list.scores.length], [null, 1]);
    assert.notEqual((await send("/start", {})).data.id, id, "the next one is new");
  });

  test("two warnings, then the whole exam is handed in, also when Reading did not start", async () => {
    const send = await signedInHere("left");
    const { id } = (await send("/start", {})).data;
    assert.equal((await send(`/attempts/${id}/warn`, { reason: "toString" })).status, 400);
    await send(`/attempts/${id}/answer`, { number: 1, label: "A" });
    assert.deepEqual((await send(`/attempts/${id}/warn`, { reason: "left", key: "k1" })).data, { count: 1, over: false });
    const reading = await next(send, id);
    assert.equal((await send(`/attempts/${id}/warn`, { reason: "left", key: "k2" })).status, 409, "this half is over");
    assert.deepEqual((await send(`/attempts/${reading}/warn`, { reason: "copy", key: "k3" })).data, { count: 2, over: false }, "Reading goes on counting");
    assert.equal((await send(`/attempts/${reading}/answer`, { number: 101, label: "A" })).status, 204);
    assert.deepEqual((await send(`/attempts/${reading}/warn`, { reason: "left", key: "k4" })).data, { count: 3, over: true });
    assert.equal((await send(`/attempts/${reading}/answer`, { number: 102, label: "A" })).status, 409);
    const { done, score } = (await send(`/attempts/${reading}`)).data;
    assert.deepEqual([done, score.listening, score.reading], [true, 165, 165], "what was answered counts");

    const early = await signedInHere("early");
    const first = (await early("/start", {})).data.id;
    for (const count of [1, 2, 3]) assert.equal((await early(`/attempts/${first}/warn`, { reason: "left", key: `n${count}` })).data.count, count);
    const data = (await early(`/attempts/${first}`)).data;
    assert.ok(data.done && data.otherId && data.score);
    assert.equal((await early("")).data.open, null);
  });

  test("one page at a time, closing is free once, and a warning that is sent again counts once", async () => {
    const send = await signedInHere("pages");
    const { id } = (await send("/start", {})).data;
    const path = `/attempts/${id}`;
    const open = async (page: unknown, on = path) => { const { status, data } = await send(`${on}/open`, { page }); return status === 200 ? data.closed : status; };
    for (const page of [undefined, "", 5, "x".repeat(65)]) assert.equal(await open(page), 400);
    assert.equal(await open("a"), null);
    assert.equal(await open("a"), null, "the same page is no return");
    assert.equal(await open("b"), 423);
    for (const [route, body] of [["?page=b", undefined], ["/answer", { number: 1, label: "A", page: "b" }], ["/position", { number: 1, page: "b" }], ["/warn", { reason: "left", key: "b", page: "b" }], ["/close", { page: "b" }], ["/finish", { page: "b" }]] as const) {
      assert.equal((await send(path + route, body)).status, 423, route);
    }
    assert.equal((await send(`${path}?page=a`)).status, 200);
    for (const _ of [1, 2]) assert.deepEqual((await send(`${path}/warn`, { reason: "left", key: "same", page: "a" })).data, { count: 1, over: false });

    await send(`${path}/close`, { page: "a", covered: true });
    assert.equal(await open("b"), null, "closed behind the cover");
    await send(`${path}/close`, { page: "b" });
    assert.deepEqual(await open("c"), { count: 0, over: false }, "the first time is free");
    const second = `/attempts/${(await send(`${path}/finish`, { page: "c" })).data.next}`;
    assert.equal(await open("c", second), null, "Reading stays on the page");
    assert.equal(await open("d", second), 423);
    await db.query("UPDATE attempts SET page_seen_at = now() - interval '26 seconds' WHERE id = $1", [second.split("/")[2]]);
    assert.deepEqual(await open("d", second), { count: 2, over: false }, "a silent page lost it, and Reading knows the first return");
    await send(`${second}/close`, { page: "d" });
    assert.deepEqual(await open("e", second), { count: 3, over: true });
    assert.equal(await open("e", second), 409);
    assert.equal((await send(path)).data.done, true, "every page can see the result");
  });

  test("closes Reading after 75 minutes, and nobody opens the work of others", async () => {
    const send = await signedInHere("late");
    const id = await next(send, (await send("/start", {})).data.id);
    const path = `/attempts/${id}`;
    await db.query("UPDATE attempts SET started_at = now() - interval '77 minutes' WHERE id = $1", [id]);
    assert.equal((await send(path)).data.secondsLeft, 0);
    assert.equal((await send(`${path}/answer`, { number: 101, label: "A" })).status, 409);

    const other = await signedIn("other");
    for (const [route, body] of [["", undefined], ["/audio/1", undefined], ["/picture/1", undefined], ["/answer", { number: 101, label: "A" }], ["/position", { number: 1 }], ["/finish", {}], ["/open", { page: "a" }], ["/close", { page: "a" }], ["/warn", { reason: "left", key: "k6" }]] as const) {
      assert.equal((await other(path + route, body)).status, 404, route);
    }
    for (const body of [{}, { number: "101", label: "A" }, { number: 101, label: "E" }, { number: 101, label: ["A"] }]) assert.equal((await send(`${path}/answer`, body)).status, 400);
    await db.query("UPDATE tests SET state = 'review' WHERE id = $1", [ids.reading]);
    assert.equal((await send(path)).status, 404, "taken back by an admin");
    assert.notEqual((await send("/start", {})).data?.id, id, "so another exam starts");
    await db.query("UPDATE tests SET state = 'published' WHERE id = $1", [ids.reading]);
  });
});
