// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("certificates with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const run = Date.now();
  after(async () => {
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@certificates.test`]);
    await db.end();
  });

  async function signedIn(name: string) {
    const token = randomBytes(32).toString("hex");
    await db.query(
      `WITH u AS (INSERT INTO users (email, password_hash) VALUES ($1, 'x') RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name) SELECT id, 'Test' FROM u)
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
      [`${name}.${run}@certificates.test`, hashToken(token)],
    );
    return `session=${token}`;
  }
  const get = async (path: string, cookie: string) => {
    const response = await fetch(`${url}/api/${path}`, { headers: { cookie } });
    return { status: response.status, data: await response.json() };
  };
  const choose = async (id: unknown, cookie: string) =>
    (
      await fetch(`${url}/api/certificates/current`, {
        method: "POST",
        headers: { "Content-Type": "application/json", cookie },
        body: JSON.stringify({ id }),
      })
    ).status;

  test("only signed-in users can see and choose", async () => {
    assert.equal((await get("certificates", "")).status, 401);
    assert.equal(await choose(1, ""), 401);
  });

  test("saves the choice for this user only", async () => {
    const [cookie, other] = [await signedIn("a"), await signedIn("b")];
    assert.equal((await get("auth/me", cookie)).data.certificate, null);
    const { data } = await get("certificates", cookie);
    const toeic = data.find((certificate: { name: string }) => certificate.name === "TOEIC");
    assert.equal(await choose(toeic.id, cookie), 200);
    assert.equal((await get("auth/me", cookie)).data.certificate, "TOEIC");
    assert.equal((await get("auth/me", other)).data.certificate, null);
  });

  test("remembers that the account was asked, for this account only", async () => {
    const [cookie, other] = [await signedIn("d"), await signedIn("e")];
    assert.equal((await get("auth/me", cookie)).data.askedCertificate, false);
    const mark = (headers: Record<string, string>) => fetch(`${url}/api/certificates/asked`, { method: "POST", headers });
    assert.equal((await mark({})).status, 401);
    assert.equal((await mark({ cookie })).status, 204);
    assert.equal((await get("auth/me", cookie)).data.askedCertificate, true);
    assert.equal((await get("auth/me", other)).data.askedCertificate, false);
  });

  test("refuses one that is not ready, or not in the list", async () => {
    const cookie = await signedIn("c");
    const { data } = await get("certificates", cookie);
    const ielts = data.find((certificate: { name: string }) => certificate.name === "IELTS");
    for (const id of [ielts.id, 0, -1, 1.5, 2 ** 40, "1", null, undefined]) {
      assert.equal(await choose(id, cookie), 400, String(id));
    }
    assert.equal((await get("auth/me", cookie)).data.certificate, null);
  });
});
