// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("messages with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const run = Date.now();
  const visitor = `visitor.${run}@messages.test`;
  let admin = "";
  let learner = "";

  async function signedIn(name: string, role: string) {
    const token = randomBytes(32).toString("hex");
    await db.query(
      `WITH u AS (INSERT INTO users (email, password_hash, role, email_verified_at) VALUES ($1, 'x', $3, now()) RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name) SELECT id, 'Mai' FROM u)
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
      [`${name}.${run}@messages.test`, hashToken(token), role],
    );
    return `session=${token}`;
  }
  async function send(path: string, cookie: string, body?: unknown) {
    const response = await fetch(`${url}/api/${path}`, {
      headers: { "Content-Type": "application/json", cookie },
      ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }),
    });
    return { status: response.status, data: await response.json().catch(() => undefined) };
  }
  const mine = async () => (await send("admin/messages", admin)).data.filter((one: { email: string }) => one.email.includes(`.${run}@`));

  before(async () => {
    admin = await signedIn("admin", "admin");
    learner = await signedIn("learner", "user");
  });
  after(async () => {
    await db.query("DELETE FROM messages WHERE email LIKE $1", [`%.${run}@messages.test`]);
    await db.query("DELETE FROM logs WHERE user_id IN (SELECT id FROM users WHERE email LIKE $1)", [`%.${run}@messages.test`]);
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@messages.test`]);
    await db.end();
  });

  test("a visitor needs an email and a real message", async () => {
    assert.deepEqual(await send("contact", "", { text: "Hello, I need help." }), { status: 400, data: { field: "email" } });
    assert.deepEqual(await send("contact", "", { email: visitor, text: "   short   " }), { status: 400, data: { field: "text" } });
    assert.equal((await send("contact", "", { email: visitor, text: "x".repeat(2001) })).status, 400);
    assert.equal((await send("contact", "", { email: visitor, text: "Hello, I need help." })).status, 204);
  });

  test("a learner cannot write in the name of someone else", async () => {
    assert.equal((await send("contact", learner, { email: visitor, text: "The audio does not play." })).status, 204);
    const [newest] = await mine();
    assert.equal(newest.email, `learner.${run}@messages.test`);
    assert.equal(newest.name, "Mai");
  });

  test("only an admin can read and change messages", async () => {
    assert.equal((await send("admin/messages", "")).status, 401);
    assert.equal((await send("admin/messages", learner)).status, 403);
    assert.equal((await send("admin/messages/1/remove", learner, {})).status, 403);
  });

  test("a finished message goes to the end, and can come back or be removed", async () => {
    const [first, second] = await mine();
    assert.equal((await send(`admin/messages/${first.id}/done`, admin, {})).status, 204);
    assert.deepEqual((await mine()).map((one: { id: string; done: boolean }) => [one.id, one.done]), [[second.id, false], [first.id, true]]);
    assert.equal((await send(`admin/messages/${first.id}/reopen`, admin, {})).status, 204);
    assert.equal((await mine())[0].id, first.id);
    assert.equal((await send(`admin/messages/${first.id}/remove`, admin, {})).status, 204);
    assert.equal((await send(`admin/messages/${first.id}/remove`, admin, {})).status, 404);
    assert.equal((await send(`admin/messages/${second.id}/toString`, admin, {})).status, 404);
  });

  test("one address can send five messages a day", async () => {
    for (let count = 1; count < 5; count++) assert.equal((await send("contact", "", { email: visitor, text: "Hello again, dear team." })).status, 204);
    assert.equal((await send("contact", "", { email: visitor, text: "Hello again, dear team." })).status, 429);
  });
});
