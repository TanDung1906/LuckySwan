import assert from "node:assert/strict";
import { test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const url = await startServer();

test("register rejects invalid details and names the field", async () => {
  const valid = { name: "Test", email: "test@example.com", phone: "0912345678", password: "long enough" };
  const cases = [
    { name: "  " },
    { name: 1 },
    { email: "no-at-sign" },
    { email: "a b@example.com" },
    { password: "1234567" },
    { password: undefined },
    { phone: "123" },
    { phone: "+84912345678" },
  ];
  for (const change of cases) {
    const response = await fetch(`${url}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...valid, ...change }),
    });
    assert.equal(response.status, 400, JSON.stringify(change));
    assert.deepEqual(await response.json(), { field: Object.keys(change)[0] });
  }
});

test("me returns 401 without a valid session cookie", async () => {
  for (const cookie of ["", "session=abc"]) {
    const response = await fetch(`${url}/api/auth/me`, { headers: { cookie } });
    assert.equal(response.status, 401);
  }
});
