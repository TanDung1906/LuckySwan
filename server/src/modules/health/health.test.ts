import assert from "node:assert/strict";
import { test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const url = await startServer();

test("health check returns 503 when the database is down", async () => {
  const response = await fetch(`${url}/api/health`);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { database: "disconnected" });
});

test("an unknown address gets a JSON 404, and every reply has the safety headers", async () => {
  const response = await fetch(`${url}/api/nothing-here`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Not found" });
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.match(response.headers.get("content-security-policy")!, /default-src 'none'/);
  assert.equal(response.headers.get("x-powered-by"), null);
});
