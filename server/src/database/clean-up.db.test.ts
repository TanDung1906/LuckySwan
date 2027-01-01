// Needs a spare database: set TEST_DATABASE_URL and run the migrations on it. Skipped otherwise.
import assert from "node:assert/strict";
import { after, mock, test } from "node:test";

const databaseUrl = process.env.TEST_DATABASE_URL;

test("old logs go at the start and again each day, newer ones stay", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  process.env.DATABASE_URL = databaseUrl;
  const { db } = await import("./pool.js");
  const { cleanUpEveryDay } = await import("./clean-up.js");
  after(() => db.end());
  const add = (days: number) => db.query("INSERT INTO logs (action, at) VALUES ('clean-up test', now() - $1 * interval '1 day')", [days]);
  const count = async () => (await db.query("SELECT count(*)::int AS n FROM logs WHERE action = 'clean-up test'")).rows[0].n;

  await add(91);
  await add(89);
  mock.timers.enable({ apis: ["setInterval"] });
  await cleanUpEveryDay();
  assert.equal(await count(), 1);

  await add(91);
  mock.timers.tick(24 * 60 * 60 * 1000);
  mock.timers.reset();
  for (let i = 0; i < 50 && (await count()) > 1; i++) await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(await count(), 1);
  await db.query("DELETE FROM logs WHERE action = 'clean-up test'");
});
