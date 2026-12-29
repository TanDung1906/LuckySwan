import assert from "node:assert/strict";
import { test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const url = await startServer();

test("health check returns 503 when the database is down", async () => {
  const response = await fetch(`${url}/api/health`);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { database: "disconnected" });
});
