// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";
import { storage } from "../../shared/storage.js";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("admin with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const { hashPassword } = await import("../auth/password.js");
  const run = Date.now();
  let testId: number;
  let questionIds: number[];
  let admin: { id: string; cookie: string };

  async function signedIn(name: string, role = "user") {
    const token = randomBytes(32).toString("hex");
    const { rows } = await db.query<{ user_id: string }>(
      `WITH u AS (INSERT INTO users (email, password_hash, role, email_verified_at) VALUES ($1, $3, $4, now()) RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name) SELECT id, 'Test' FROM u)
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u RETURNING user_id`,
      [`${name}.${run}@admin.test`, hashToken(token), await hashPassword("password"), role],
    );
    return { id: rows[0].user_id, cookie: `session=${token}` };
  }
  async function send(path: string, cookie: string, body?: unknown) {
    const response = await fetch(`${url}/api/${path}`, {
      headers: { "Content-Type": "application/json", cookie },
      ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }),
    });
    return { status: response.status, data: await response.json().catch(() => undefined) };
  }

  before(async () => {
    admin = await signedIn("admin", "admin");
    const { rows } = await db.query<{ id: number }>(
      `WITH book AS (INSERT INTO books (certificate_id, name, folder, reading_file, key_file, state)
         SELECT id, $1, $1, 'a.pdf', 'b.pdf', 'ready' FROM certificates WHERE name = 'TOEIC' RETURNING id, certificate_id)
       INSERT INTO tests (certificate_id, title, book_id, number, state) SELECT certificate_id, $1, id, 1, 'review' FROM book RETURNING id`,
      [`book ${run}`],
    );
    testId = rows[0].id;
    questionIds = [];
    for (const [part, position] of [["Part 5", 101], ["Part 7", 147]] as const) {
      const { rows: added } = await db.query<{ id: number }>(
        "INSERT INTO questions (part_id, prompt, source, problems) SELECT id, 'Old', $2, $3 FROM parts WHERE name = $1 RETURNING id",
        [part, `book ${run}`, position === 101 ? ["Answer B is empty."] : []],
      );
      questionIds.push(added[0].id);
      await db.query("INSERT INTO options (question_id, label, content, is_correct) SELECT $1, label, 'x', label = 'A' FROM unnest(ARRAY['A','B','C','D']) AS label", [added[0].id]);
      await db.query("INSERT INTO test_questions (test_id, question_id, position) VALUES ($1, $2, $3)", [testId, added[0].id, position]);
    }
  });
  after(async () => {
    await db.query("DELETE FROM logs WHERE user_id IN (SELECT id FROM users WHERE email LIKE $1)", [`%.${run}@admin.test`]);
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@admin.test`]);
    await db.query("DELETE FROM books WHERE name = $1", [`book ${run}`]);
    await db.query("DELETE FROM questions WHERE source = $1", [`book ${run}`]);
    await db.end();
  });

  test("every admin address refuses visitors and learners", async () => {
    const learner = await signedIn("learner");
    const reads = ["overview", "logs", "users", "papers", "job", `tests/${testId}`, "questions", `questions/${questionIds[0]}`, `questions/${questionIds[0]}/scans/0`, `questions/${questionIds[0]}/key`];
    const writes = [`users/${learner.id}/make-admin`, "books", "books/1/continue", "books/1/stop", "books/1/remove", `tests/${testId}/read`, `tests/${testId}/stop`, `tests/${testId}/publish`, `tests/${testId}/take-back`, `questions/${questionIds[0]}`];
    for (const [path, body] of [...reads.map((path) => [path, undefined] as const), ...writes.map((path) => [path, {}] as const)]) {
      assert.equal((await send(`admin/${path}`, "", body)).status, 401, path);
      assert.equal((await send(`admin/${path}`, learner.cookie, body)).status, 403, path);
    }
  });

  test("a blocked user is signed out and cannot sign in until unblocked", async () => {
    const user = await signedIn("blocked");
    const login = () => send("auth/login", "", { email: `blocked.${run}@admin.test`, password: "password" });
    assert.equal((await send(`admin/users/${user.id}/block`, admin.cookie, {})).status, 204);
    assert.equal((await send("auth/me", user.cookie)).status, 401);
    assert.deepEqual(await login(), { status: 403, data: { blocked: true } });
    assert.equal((await send(`admin/users/${user.id}/make-admin`, admin.cookie, {})).status, 204);
    assert.equal((await db.query("SELECT role FROM users WHERE id = $1", [user.id])).rows[0].role, "user");
    assert.equal((await send(`admin/users/${user.id}/unblock`, admin.cookie, {})).status, 204);
    assert.equal((await login()).status, 200);
  });

  test("a role change works at once, and admins cannot change themselves", async () => {
    const user = await signedIn("second");
    await send(`admin/users/${user.id}/make-admin`, admin.cookie, {});
    assert.equal((await send("admin/overview", user.cookie)).status, 200);
    await send(`admin/users/${user.id}/remove-admin`, admin.cookie, {});
    assert.equal((await send("admin/overview", user.cookie)).status, 403);
    for (const change of ["block", "remove-admin"]) assert.equal((await send(`admin/users/${admin.id}/${change}`, admin.cookie, {})).status, 409);
    for (const path of ["0/block", "abc/block", `${user.id}/delete`, `${user.id}/constructor`]) {
      assert.equal((await send(`admin/users/${path}`, admin.cookie, {})).status, 404, path);
    }
  });

  test("a paper is published only after every problem is checked", async () => {
    const publish = () => send(`admin/tests/${testId}/publish`, admin.cookie, {});
    const fixed = { prompt: "New", choices: ["1", "2", "3", "4"], correct: "C", passage: "", explanation: "Vì sao đúng" };
    const save = (body: unknown, id = questionIds[0]) => send(`admin/questions/${id}`, admin.cookie, body);
    assert.equal((await publish()).status, 409);
    for (const wrong of [{ prompt: " " }, { choices: ["1", "2", "3"] }, { choices: ["1", "2", "3", " "] }, { correct: "E" }, { correct: null }, { prompt: "a\0b" }]) {
      assert.equal((await save({ ...fixed, ...wrong })).status, 400, JSON.stringify(wrong));
    }
    assert.equal((await save(fixed, questionIds[1])).status, 400); // Part 7 needs its text
    assert.equal((await save(fixed)).status, 204);
    const { data } = await send(`admin/questions/${questionIds[0]}`, admin.cookie);
    assert.deepEqual([data.prompt, data.correct, data.choices[1].content, data.problems, data.explanation], ["New", "C", "2", [], "Vì sao đúng"]);

    assert.equal((await publish()).status, 204);
    const statuses = async () => (await db.query("SELECT DISTINCT status FROM questions WHERE source = $1", [`book ${run}`])).rows;
    assert.deepEqual(await statuses(), [{ status: "reviewed" }]);
    assert.equal((await send(`admin/tests/${testId}/take-back`, admin.cookie, {})).status, 204);
    assert.deepEqual(await statuses(), [{ status: "draft" }]);
  });

  test("a book gets its files from the browser, and only what fits", async () => {
    const folder = join(storage, `toeic/zz-${run}`);
    after(() => rm(folder, { recursive: true, force: true }));
    const { rows } = await db.query<{ id: number; name: string }>("SELECT id, name FROM certificates");
    const [toeic, ielts] = ["TOEIC", "IELTS"].map((name) => rows.find((row) => row.name === name)!.id);
    const pdf = "%PDF-1.7 test";
    const book = { certificateId: toeic, name: `Zz ${run}`, sizes: { reading: pdf.length, "reading-answers": pdf.length } };
    const add = (change: object = {}) => send("admin/books", admin.cookie, { ...book, ...change });
    const put = (id: number, role: string, body: string, cookie = admin.cookie) =>
      fetch(`${url}/api/admin/books/${id}/files/${role}`, { method: "PUT", headers: { "Content-Type": "application/pdf", cookie }, body }).then((response) => response.status);

    for (const wrong of [{ name: " " }, { name: "///" }, { sizes: { reading: 1 } }, { sizes: { ...book.sizes, "../x": 1 } }, { sizes: { ...book.sizes, "explanation-0": 1 } }, { sizes: { ...book.sizes, "audio-1": 1 } }, { sizes: null }]) {
      assert.equal((await add(wrong)).status, 400, JSON.stringify(wrong));
    }
    for (const certificateId of [ielts, 0, "1", 2 ** 40]) assert.equal((await add({ certificateId })).status, 409, String(certificateId));

    const { data } = await add({ name: `../Zz ${run}` }); // the name never leaves the folder
    after(() => db.query("DELETE FROM books WHERE id = $1", [data.id]));
    assert.deepEqual(data.needed, ["reading", "reading-answers"]);
    assert.equal(await put(data.id, "reading", pdf, ""), 401);
    assert.equal(await put(data.id, "reading", pdf, (await signedIn("uploader")).cookie), 403);
    assert.equal(await put(data.id, "other", pdf), 404);
    assert.equal(await put(data.id, "reading", "not a pdf"), 400);
    assert.equal(await put(data.id, "reading", pdf), 204);
    assert.equal((await send(`admin/books/${data.id}/continue`, admin.cookie, {})).status, 409); // the answers are missing

    // Trying again sends only what is missing.
    assert.deepEqual((await add()).data, { id: data.id, needed: ["reading-answers"] });
    assert.equal(await put(data.id, "reading-answers", pdf), 204);
    const withExplanation = (await add({ sizes: { ...book.sizes, "explanation-10": pdf.length, "script-2": pdf.length, "audio-1-32-34": 8 } })).data;
    assert.deepEqual(withExplanation.needed, ["explanation-10", "script-2", "audio-1-32-34"]);
    assert.equal(await put(data.id, "audio-1-32-34", pdf), 400); // a PDF is not sound
    for (const role of withExplanation.needed) assert.equal(await put(data.id, role, role.startsWith("audio") ? "ID3 test" : pdf), 204);
    assert.deepEqual(await readdir(join(folder, "audio")), ["audio-1-32-34.mp3"]);
    assert.deepEqual((await readdir(folder)).sort(), ["audio", "explanation-10.pdf", "reading-answers.pdf", "reading.pdf", "script-2.pdf"]);
    await add(); // without the explanation this time
    assert.deepEqual((await readdir(folder)).sort(), ["audio", "reading-answers.pdf", "reading.pdf"]);
    assert.deepEqual(await readdir(join(folder, "audio")), []);
    const setState = (state: string) => db.query("UPDATE books SET state = $2 WHERE id = $1", [data.id, state]);
    await setState("ready");
    assert.equal((await add()).status, 409);
    assert.equal(await put(data.id, "reading", pdf), 404);

    // Removing takes the questions and texts too, but not while it is read and not after learners used it.
    const { rows: added } = await db.query<{ id: number; test_id: number }>(
      `WITH test AS (INSERT INTO tests (certificate_id, title, book_id, number, state) VALUES ($1, 'Zz', $2, 1, 'review') RETURNING id),
            text AS (INSERT INTO passages (content) VALUES ($3) RETURNING id),
            question AS (INSERT INTO questions (part_id, passage_id, source) SELECT parts.id, text.id, $3 FROM parts, text WHERE parts.name = 'Part 7' RETURNING id)
       INSERT INTO test_questions (test_id, question_id, position) SELECT test.id, question.id, 147 FROM test, question RETURNING test_id, question_id AS id`,
      [toeic, data.id, `Zz ${run}`],
    );
    const remove = async () => (await send(`admin/books/${data.id}/remove`, admin.cookie, {})).status;
    await setState("working");
    assert.equal(await remove(), 404);
    await setState("ready");
    const { rows: attempts } = await db.query("INSERT INTO attempts (user_id, test_id) VALUES ($1, $2) RETURNING id", [admin.id, added[0].test_id]);
    assert.equal(await remove(), 409);
    await db.query("DELETE FROM attempts WHERE id = $1", [attempts[0].id]);
    assert.equal(await remove(), 204);
    await assert.rejects(readdir(folder));
    const { rows: left } = await db.query("SELECT FROM questions WHERE source = $1 UNION ALL SELECT FROM passages WHERE content = $1", [`Zz ${run}`]);
    assert.equal(left.length, 0);
  });

  test("logs show who did what, never a password", async () => {
    await send("auth/login", "", { email: `admin.${run}@admin.test`, password: "wrong password" });
    const { data } = await send(`admin/logs?search=${run}`, admin.cookie);
    const actions = data.logs.map((row: { action: string }) => row.action);
    for (const action of ["Blocked a user", "Wrong password", "Signed in"]) assert.ok(actions.includes(action), action);
    assert.ok(!JSON.stringify(data).includes("wrong password"));
    const older = await send(`admin/logs?search=${run}&before=${data.logs[0].id}`, admin.cookie);
    assert.equal(older.data.logs[0].id, data.logs[1].id);
  });
});
