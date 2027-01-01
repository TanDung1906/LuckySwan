// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";
import * as mupdf from "mupdf";
import { storage } from "../../shared/storage.js";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("admin with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const { hashPassword } = await import("../auth/password.js");
  const { sending } = await import("../auth/verify-email.js");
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
    const reads = ["to-check", "overview", "logs", "users", "papers", "job", "notices", "words", `tests/${testId}`, "questions", `questions/${questionIds[0]}`, `questions/${questionIds[0]}/scans/0`, `questions/${questionIds[0]}/key`, `questions/${questionIds[0]}/suggestion`, `questions/${questionIds[0]}/audio`, `questions/${questionIds[0]}/picture`];
    const writes = ["notices", "notices/1/remove", "words/1/hide", "publish-ready", "line", `users/${learner.id}/make-admin`, "books", "books/1/continue", "books/1/stop", "books/1/remove", `tests/${testId}/read`, `tests/${testId}/stop`, `tests/${testId}/publish`, `tests/${testId}/take-back`, `questions/${questionIds[0]}`, `questions/${questionIds[0]}/picture`];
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

  test("an inactive user cannot set a new password, also not with a code from before", async () => {
    const user = await signedIn("noreset");
    const email = `noreset.${run}@admin.test`;
    await db.query("INSERT INTO email_codes (user_id, code_hash, expires_at) VALUES ($1, $2, now() + interval '3 minutes')", [user.id, await hashPassword("123456")]);
    await send(`admin/users/${user.id}/block`, admin.cookie, {});
    assert.equal((await send("auth/forgot-password", "", { email })).status, 200, "the answer does not tell that the account exists");
    await Promise.all(sending);
    assert.equal((await db.query("SELECT 1 FROM email_codes WHERE user_id = $1", [user.id])).rowCount, 0);
    assert.equal((await send("auth/reset-password", "", { email, code: "123456", password: "new password" })).status, 400);
  });

  test("two admins who switch each other off at once leave one admin", async () => {
    const [one, two] = [await signedIn("boss1", "admin"), await signedIn("boss2", "admin")];
    for (let round = 0; round < 5; round++) {
      await db.query("UPDATE users SET role = 'admin' WHERE id = ANY($1)", [[one.id, two.id]]);
      const replies = await Promise.all([send(`admin/users/${two.id}/remove-admin`, one.cookie, {}), send(`admin/users/${one.id}/remove-admin`, two.cookie, {})]);
      assert.deepEqual(replies.map((reply) => reply.status).sort(), [204, 403]);
    }
  });

  test("users can be listed by active and inactive", async () => {
    const user = await signedIn("status");
    const list = async (status: string) => (await send(`admin/users?search=status.${run}&status=${status}`, admin.cookie)).data.length;
    assert.deepEqual([await list("active"), await list("inactive"), await list("constructor")], [1, 0, 1]);
    await send(`admin/users/${user.id}/block`, admin.cookie, {});
    assert.deepEqual([await list("active"), await list("inactive"), await list("")], [0, 1, 1]);
  });

  test("a notice reaches the chosen learners or everyone who is active, and can be taken back", async () => {
    const [one, two, off] = [await signedIn("notice1"), await signedIn("notice2"), await signedIn("notice3")];
    await send(`admin/users/${off.id}/block`, admin.cookie, {});
    const bell = async (cookie: string) => (await send("notices", cookie)).data.notices.map((notice: { title: string }) => notice.title);
    const notice = { title: "Hi", text: "Two\nlines" };
    for (const wrong of [{ title: " " }, { title: "a".repeat(101) }, { text: "" }, { text: "a".repeat(1001) }, { to: [] }, { to: ["x"] }, { to: "some" }, { to: undefined }]) {
      assert.equal((await send("admin/notices", admin.cookie, { ...notice, to: "all", ...wrong })).status, 400, JSON.stringify(wrong).slice(0, 40));
    }
    assert.equal((await send("admin/notices", one.cookie, { ...notice, to: "all" })).status, 403);
    assert.equal((await send("admin/notices", admin.cookie, { ...notice, to: [off.id, admin.id] })).status, 409); // nobody can get it

    assert.deepEqual(await send("admin/notices", admin.cookie, { ...notice, to: [one.id, one.id, off.id] }), { status: 201, data: { sent: 1 } });
    assert.deepEqual([await bell(one.cookie), await bell(two.cookie)], [["Hi"], []]);
    await send("admin/notices", admin.cookie, { ...notice, title: "All", to: "all" });
    assert.deepEqual([await bell(one.cookie), await bell(two.cookie)], [["All", "Hi"], ["All"]]);

    await send("notices/read", one.cookie, {});
    const [all, chosen] = (await send("admin/notices", admin.cookie)).data;
    assert.deepEqual([all.isForAll, all.read, chosen.sent, chosen.read, chosen.names], [true, 1, 1, 1, ["Test"]]);
    for (const { id } of [all, chosen]) assert.equal((await send(`admin/notices/${id}/remove`, admin.cookie, {})).status, 204);
    assert.equal((await send(`admin/notices/${all.id}/remove`, admin.cookie, {})).status, 404);
    assert.deepEqual(await bell(one.cookie), []);
  });

  test("a word can be hidden and shown again", async () => {
    const find = async () => (await send("admin/words", admin.cookie)).data.find((word: { isHidden: boolean; id: number }) => word.id === id);
    const id = (await send("admin/words", admin.cookie)).data.find((word: { isHidden: boolean }) => !word.isHidden).id;
    assert.equal((await send(`admin/words/${id}/hide`, admin.cookie, {})).status, 204);
    assert.equal((await find()).isHidden, true);
    assert.equal((await send(`admin/words/${id}/show`, admin.cookie, {})).status, 204);
    assert.equal((await find()).isHidden, false);
    assert.equal((await send("admin/words/0/hide", admin.cookie, {})).status, 404);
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

  test("the AI solves a question once, and never changes the answer", async (t) => {
    after(() => rm(join(storage, `book ${run}`), { recursive: true, force: true }));
    process.env.GEMINI_API_KEY ??= "test";
    const real = globalThis.fetch;
    const asked: string[] = [];
    t.mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
      if (!String(url).includes("googleapis")) return real(url, options);
      asked.push(String(options.body));
      return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify({ explanation: "Vì D", answer: "D" }) }] } }] });
    });
    const get = (id: number) => send(`admin/questions/${id}/suggestion`, admin.cookie);
    const before = (await send(`admin/questions/${questionIds[0]}`, admin.cookie)).data;
    const both = await Promise.all([get(questionIds[0]), get(questionIds[0])]);
    for (const { data } of [...both, await get(questionIds[0])]) assert.deepEqual(data, { explanation: "Vì D", answer: "D" });
    assert.equal(asked.length, 1);
    assert.deepEqual((await send(`admin/questions/${questionIds[0]}`, admin.cookie)).data, before);
    assert.equal((await get(0)).status, 404);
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
    await setState("working");
    assert.equal((await add()).status, 409);
    assert.equal(await put(data.id, "reading", pdf), 404);
    await setState("ready");

    // Removing takes the questions and texts too, but not while it is read and not after learners used it.
    const { rows: added } = await db.query<{ id: number; test_id: number }>(
      `WITH test AS (INSERT INTO tests (certificate_id, title, book_id, number, state) VALUES ($1, 'Zz', $2, 1, 'review') RETURNING id),
            text AS (INSERT INTO passages (content) VALUES ($3) RETURNING id),
            question AS (INSERT INTO questions (part_id, passage_id, source) SELECT parts.id, text.id, $3 FROM parts, text WHERE parts.name = 'Part 7' RETURNING id)
       INSERT INTO test_questions (test_id, question_id, position) SELECT test.id, question.id, 147 FROM test, question RETURNING test_id, question_id AS id`,
      [toeic, data.id, `Zz ${run}`],
    );
    // A book with tests takes files that were missing, but its main files stay the same.
    const { rows: listening } = await db.query<{ passage_id: string }>(
      `WITH test AS (INSERT INTO tests (certificate_id, title, book_id, number, section, state) VALUES ($1, 'Zz', $2, 1, 'listening', 'review') RETURNING id),
            text AS (INSERT INTO passages (content) VALUES ($3) RETURNING id),
            question AS (INSERT INTO questions (part_id, passage_id, source, problems) SELECT parts.id, text.id, $3, '{The audio is missing.,other}' FROM parts, text WHERE parts.name = 'Part 3' RETURNING id, passage_id),
            place AS (INSERT INTO test_questions (test_id, question_id, position) SELECT test.id, question.id, 33 FROM test, question)
       SELECT passage_id FROM question`,
      [toeic, data.id, `Zz ${run}`],
    );
    assert.equal((await add({ sizes: { ...book.sizes, reading: 5 } })).status, 409); // another book with the same name
    assert.equal(await put(data.id, "reading", pdf), 404);
    assert.deepEqual((await add({ sizes: { ...book.sizes, "audio-1-32-34": 8 } })).data.needed, ["audio-1-32-34"]);
    assert.equal(await put(data.id, "audio-1-32-34", "ID3 test"), 204);
    assert.deepEqual((await add()).data.needed, []); // and nothing is taken away
    assert.deepEqual(await readdir(join(folder, "audio")), ["audio-1-32-34.mp3"]);
    const { rows: linked } = await db.query("SELECT passages.audio_path, problems FROM passages JOIN questions ON passage_id = passages.id WHERE passages.id = $1", [listening[0].passage_id]);
    assert.deepEqual(linked, [{ audio_path: `toeic/zz-${run}/audio/audio-1-32-34.mp3`, problems: ["other"] }]);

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

  test("an admin hears a Listening question and moves the frame of its picture", async () => {
    const folder = `toeic/zz-picture-${run}`;
    const page = new mupdf.Pixmap(mupdf.ColorSpace.DeviceRGB, [0, 0, 200, 400], false);
    page.clear(255);
    await mkdir(join(storage, folder));
    try {
      await writeFile(join(storage, folder, "page.jpg"), page.asJPEG(80, false));
      await writeFile(join(storage, folder, "sound.mp3"), "ID3 test");
      const { rows } = await db.query<{ id: number }>(
        `WITH book AS (INSERT INTO books (certificate_id, name, folder, reading_file, key_file, state) SELECT id, $1, $1, 'r', 'k', 'ready' FROM certificates WHERE name = 'TOEIC' RETURNING id, certificate_id),
              halves AS (INSERT INTO tests (certificate_id, title, book_id, number, section, state) SELECT certificate_id, $1, id, 1, section, 'review' FROM book, unnest(ARRAY['reading', 'listening']) AS section RETURNING id, section),
              sound AS (INSERT INTO passages (audio_path) VALUES ($1 || '/sound.mp3') RETURNING id),
              question AS (INSERT INTO questions (part_id, passage_id, source, scan_paths, problems) SELECT parts.id, sound.id, $1, ARRAY[$1 || '/page.jpg'], '{x}' FROM parts, sound WHERE parts.name = 'Part 1' RETURNING id),
              choices AS (INSERT INTO options (question_id, label, content, is_correct) SELECT question.id, label, 'x', false FROM question, unnest(ARRAY['A', 'B', 'C', 'D']) AS label)
         INSERT INTO test_questions (test_id, question_id, position) SELECT halves.id, question.id, 1 FROM halves, question WHERE section = 'listening' RETURNING question_id AS id`,
        [folder],
      );
      const path = `admin/questions/${rows[0].id}`;
      const get = (kind: string) => fetch(`${url}/api/${path}/${kind}`, { headers: { cookie: admin.cookie } });
      const frame = async (scan: unknown, box: unknown) => (await send(`${path}/picture`, admin.cookie, { scan, box })).status;
      const save = async () => (await send(path, admin.cookie, { prompt: "", choices: ["a", "b", "c", "d"], correct: "B", passage: "" })).status;

      assert.equal(await (await get("audio")).text(), "ID3 test");
      assert.equal((await get("picture")).status, 404);
      assert.equal(await save(), 400); // a photo question needs its photo
      for (const box of [[0, 0, 10, 10], [0, 0, 1001, 500], [500, 0, 100, 500], ["0", 0, 500, 500], undefined]) assert.equal(await frame(0, box), 400);
      assert.equal(await frame(1, [0, 0, 500, 500]), 404);
      assert.equal(await frame(0, [100, 200, 600, 700]), 204);
      const picture = new mupdf.Image(await (await get("picture")).arrayBuffer());
      assert.deepEqual([picture.getWidth(), picture.getHeight()], [100, 200]);
      const { data } = await send(path, admin.cookie);
      assert.deepEqual([data.hasAudio, data.pictureBox, data.pictureScan], [true, [100, 200, 600, 700], 0]);
      assert.equal(await save(), 204);
      assert.equal((await send(`${path}/picture`, admin.cookie, { box: null })).status, 204);
      assert.equal((await get("picture")).status, 404);
    } finally {
      await rm(join(storage, folder), { recursive: true });
    }
  });

  test("all red questions are in one list, and only ready papers are published together", async () => {
    const { rows: papers } = await db.query<{ id: number }>(
      `INSERT INTO tests (certificate_id, title, book_id, number, state) SELECT certificate_id, $2 || n, book_id, n, 'review' FROM tests, unnest(ARRAY[11, 12, 13]) AS n WHERE id = $1 ORDER BY n RETURNING id`,
      [testId, `check ${run} `],
    );
    const [red, ready, later] = papers.map((paper) => paper.id);
    const questions: number[] = [];
    for (const paper of [red, ready, later]) {
      const { rows } = await db.query<{ id: number }>(
        `WITH question AS (INSERT INTO questions (part_id, source, problems) SELECT id, 'zz', $2 FROM parts WHERE name = 'Part 5' LIMIT 1 RETURNING id)
         INSERT INTO test_questions (test_id, question_id, position) SELECT $1, id, 101 FROM question RETURNING question_id AS id`,
        [paper, paper === red ? ["Zz"] : []],
      );
      questions.push(Number(rows[0].id));
    }
    const { data } = await send("admin/to-check", admin.cookie);
    assert.ok(data.questions.some((question: { id: unknown; testId: number }) => Number(question.id) === questions[0] && question.testId === red));
    assert.ok(!data.questions.some((question: { testId: number }) => question.testId === ready));
    const isReady = (id: number) => data.ready.some((paper: { id: number }) => paper.id === id);
    assert.deepEqual([isReady(red), isReady(ready), isReady(later)], [false, true, true]);

    for (const body of [{}, { ids: "1" }, { ids: ["1"] }, { ids: [1.5] }]) assert.equal((await send("admin/publish-ready", admin.cookie, body)).status, 400);
    assert.equal((await send("admin/publish-ready", admin.cookie, { ids: [red, ready] })).status, 204);
    const { rows: states } = await db.query("SELECT state, status FROM tests JOIN test_questions ON test_id = tests.id JOIN questions ON questions.id = question_id WHERE tests.id = ANY($1) ORDER BY number", [[red, ready, later]]);
    assert.deepEqual(states.map((row) => `${row.state} ${row.status}`), ["review draft", "published reviewed", "review draft"]);
  });

  test("tests wait in line while other work is going, and a failed one holds the line", async () => {
    const { markLostJobs, startJob } = await import("../papers/jobs.js");
    const { startNext } = await import("../papers/papers.js");
    const { rows } = await db.query<{ id: number; book_id: number }>(
      `INSERT INTO tests (certificate_id, title, book_id, number, section, state) SELECT certificate_id, $2 || n, book_id, n, half, 'waiting' FROM tests, unnest(ARRAY['listening', 'reading']) AS half, unnest(ARRAY[2, 3]) AS n
       WHERE id = $1 ORDER BY half, n RETURNING id, book_id`,
      [testId, `book ${run} `],
    );
    const [listening2, listening3, reading2, reading3] = rows.map((row) => row.id);
    const post = async (path: string, body = {}) => (await send(`admin/${path}`, admin.cookie, body)).status;
    const readAll = (section: string) => post(`books/${rows[0].book_id}/read-all`, { section });
    const line = async () => {
      const { data } = await send("admin/papers", admin.cookie);
      const tests = data.flatMap((book: { tests: { id: number; place: number | null }[] }) => book.tests).filter((one: { place: number | null }) => one.place);
      return tests.sort((a: { place: number }, b: { place: number }) => a.place - b.place).map((one: { id: number }) => one.id);
    };
    const settled = async () => {
      for (;;) {
        await new Promise((resolve) => setTimeout(resolve, 50));
        const { data } = await send("admin/job", admin.cookie);
        if (data.state !== "working") return data;
      }
    };

    // Other work is going, so everything waits. The order is the order of the clicks.
    let finish = () => {};
    startJob("tests", testId, "Zz", admin.id, async () => {
      await new Promise<void>((resolve) => (finish = resolve));
      await db.query("UPDATE tests SET state = 'review' WHERE id = $1", [testId]);
    }, () => startNext(admin.id));
    assert.equal(await post(`tests/${reading3}/read`), 204);
    assert.equal(await readAll("listening"), 204);
    assert.equal(await readAll("reading"), 204); // Reading 3 keeps its place
    assert.deepEqual(await line(), [reading3, listening2, listening3, reading2]);
    assert.equal(await post("line", { ids: [reading2, listening3, testId, reading3, listening2] }), 204); // testId is being made, so it does not move
    assert.deepEqual(await line(), [reading2, listening3, reading3, listening2]);
    assert.equal(await post(`tests/${reading3}/leave-line`), 204);
    assert.equal(await post("line", { ids: [listening2, reading3, listening3] }), 204); // Reading 3 has left and stays out, Reading 2 was not in the list
    assert.deepEqual((await line()).includes(reading3), false);
    assert.equal(await post("line", { ids: [listening2, listening3, reading2] }), 204);
    assert.deepEqual(await line(), [listening2, listening3, reading2]);
    assert.equal(await post("line", { ids: ["1; DROP"] }), 400);
    assert.equal((await send("admin/job", admin.cookie)).data.inLine, 3);
    assert.equal(await post("tests/0/read"), 404);

    finish();
    await settled();
    let job = await settled(); // the first in line has started by itself, and this book has no files
    assert.deepEqual([job.id, job.state, job.inLine], [listening2, "failed", 2]);
    assert.deepEqual(await line(), [listening3, reading2]);

    // A click on one test when nothing is going starts that one, not the first in line.
    assert.equal(await post(`tests/${listening2}/read`), 204);
    job = await settled();
    assert.deepEqual([job.id, job.inLine], [listening2, 2]);

    // The server closed in the middle of a test: that test goes first.
    await db.query("UPDATE tests SET state = 'working' WHERE id = $1", [reading2]);
    assert.equal(await markLostJobs(), true);
    assert.deepEqual(await line(), [reading2, listening3]);
    assert.equal(await markLostJobs(), false);

    assert.equal(await post(`tests/${reading2}/stop`), 204);
    assert.deepEqual(await line(), []);
  });

  test("logs show who did what, never a password", async () => {
    await send("auth/login", "", { email: `admin.${run}@admin.test`, password: "wrong password" });
    const { data } = await send(`admin/logs?search=${run}`, admin.cookie);
    const actions = data.logs.map((row: { action: string }) => row.action);
    for (const action of ["Made an account inactive", "Wrong password", "Signed in"]) assert.ok(actions.includes(action), action);
    assert.ok(!JSON.stringify(data).includes("wrong password"));
    const older = await send(`admin/logs?search=${run}&before=${data.logs[0].id}`, admin.cookie);
    assert.equal(older.data.logs[0].id, data.logs[1].id);
  });
});
