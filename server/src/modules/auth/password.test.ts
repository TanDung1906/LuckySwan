import assert from "node:assert/strict";
import { test } from "node:test";
import { hashPassword, verifyPassword } from "./password.js";

test("a password matches only its own hash", async () => {
  const saved = await hashPassword("long enough");
  assert.equal(await verifyPassword("long enough", saved), true);
  assert.equal(await verifyPassword("Long enough", saved), false);
  assert.notEqual(await hashPassword("long enough"), saved);
});
