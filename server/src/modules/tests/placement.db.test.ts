// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("placement test with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const { saveToeicTest } = await import("./save-test.js");
  const { estimateScore } = await import("./placement.js");
  const run = Date.now();

  before(() =>
    saveToeicTest({
      title: `test ${run}`,
      key: new Map([[1, "A"], [7, "B"], [101, "C"], [147, "D"]]),
      listeningPath: "none/listening.pdf",
      readingPath: "none/reading.pdf",
      audioPath: null,
    }),
  );
  after(async () => {
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@placement.test`]);
    await db.query("DELETE FROM tests WHERE title = $1", [`test ${run}`]);
    await db.query("DELETE FROM questions WHERE source = $1", [`test ${run}`]);
    await db.end();
  });

  async function signedIn(name: string, certificate: string | null = "TOEIC") {
    const token = randomBytes(32).toString("hex");
    await db.query(
      `WITH u AS (INSERT INTO users (email, password_hash) VALUES ($1, 'x') RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name, certificate_id)
                  SELECT id, 'Test', (SELECT id FROM certificates WHERE name = $3) FROM u)
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
      [`${name}.${run}@placement.test`, hashToken(token), certificate],
    );
    const headers = { cookie: `session=${token}`, "Content-Type": "application/json" };
    return {
      get: async (path = "placement-test") => {
        const response = await fetch(`${url}/api/${path}`, { headers });
        return { status: response.status, data: await response.json() };
      },
      post: async (path: string, body: unknown = {}) =>
        (await fetch(`${url}/api/placement-test/${path}`, { method: "POST", headers, body: JSON.stringify(body) })).status,
    };
  }

  test("needs a signed-in user with a certificate that has a test", async () => {
    assert.equal((await fetch(`${url}/api/placement-test`)).status, 401);
    assert.equal((await (await signedIn("none", null)).get()).status, 404);
    assert.equal((await (await signedIn("ielts", "IELTS")).get()).status, 404);
  });

  test("goes from Listening to Reading to the result", async () => {
    const { get, post } = await signedIn("a");
    let { data } = await get();
    assert.equal(data.phase, "new");
    assert.deepEqual(data.questions[1], { number: 7, part: "Part 2", skill: "listening", chosen: null, labels: ["A", "B", "C"] });
    assert.ok(!JSON.stringify(data).toLowerCase().includes("correct"), "the answer key must stay on the server");
    assert.equal(await post("answer", { number: 1, label: "A" }), 409, "not started");
    assert.equal(await post("submit"), 409);

    assert.deepEqual((await Promise.all([post("start"), post("start")])).filter((status) => status >= 500), []);
    assert.equal(await post("answer", { number: 1, label: "B" }), 204);
    assert.equal(await post("answer", { number: 1, label: "A" }), 204, "can change an answer");
    assert.equal(await post("answer", { number: 7, label: "D" }), 409, "Part 2 has no D");
    assert.equal(await post("answer", { number: 2, label: "A" }), 409, "not in this paper");
    assert.equal(await post("answer", { number: 101, label: "C" }), 409, "Reading is still closed");
    assert.equal(await post("submit"), 409, "Listening is not finished");

    assert.equal(await post("reading"), 204);
    ({ data } = await get());
    assert.equal(data.phase, "reading");
    assert.ok(data.secondsLeft > 4490 && data.secondsLeft <= 4500);
    assert.equal(data.questions[0].chosen, "A");
    assert.equal(await post("answer", { number: 7, label: "B" }), 409, "Listening is closed");
    assert.equal(await post("answer", { number: 101, label: "C" }), 204);
    assert.equal(await post("answer", { number: 147, label: "A" }), 204);

    assert.equal((await get("auth/me")).data.testDone, false);
    assert.equal(await post("submit"), 204);
    assert.equal(await post("answer", { number: 147, label: "D" }), 409, "the test is over");
    assert.equal(await post("start"), 409, "only once");
    ({ data } = await get());
    assert.equal(data.phase, "done");
    assert.deepEqual(data.result.parts.map((part: { correct: number }) => part.correct), [1, 0, 1, 0]);
    assert.deepEqual([data.result.listening, data.result.reading], [250, 250]);
    assert.equal((await get("auth/me")).data.testDone, true);
  });

  test("closes Reading after 75 minutes", async () => {
    const { get, post } = await signedIn("late");
    await post("start");
    await post("reading");
    await db.query(
      `UPDATE attempts SET reading_started_at = now() - interval '77 minutes'
       WHERE user_id = (SELECT id FROM users WHERE email = $1)`,
      [`late.${run}@placement.test`],
    );
    assert.equal((await get()).data.secondsLeft, 0);
    assert.equal(await post("answer", { number: 101, label: "C" }), 409);
    assert.equal(await post("submit"), 204);
  });

  test("refuses strange input and hides files outside the test", async () => {
    const { get, post } = await signedIn("odd");
    assert.equal((await get("placement-test/files/listening.pdf")).status, 404, "not started");
    await post("start");
    for (const body of [{}, { number: "1", label: "A" }, { number: 1.5, label: "A" }, { number: 2 ** 40, label: "A" }, { number: 1, label: "\0" }, { number: 1, label: ["A"] }]) {
      assert.equal(await post("answer", body), 400, JSON.stringify(body));
    }
    for (const file of ["reading.pdf", "audio.mp3", "answers.txt", "constructor", "..%2f..%2f.env"]) {
      assert.equal((await get(`placement-test/files/${file}`)).status, 404, file);
    }
  });

  test("estimates a score from 5 to 495", () => {
    assert.deepEqual([estimateScore(0, 100), estimateScore(50, 100), estimateScore(100, 100)], [5, 250, 495]);
  });
});
