import assert from "node:assert/strict";
import { scryptSync } from "node:crypto";
import { test } from "node:test";
import { hashPassword, isOldHash, verifyPassword } from "./password.js";

test("a password matches only its own hash", async () => {
  const saved = await hashPassword("long enough");
  assert.equal(await verifyPassword("long enough", saved), true);
  assert.equal(await verifyPassword("Long enough", saved), false);
  assert.notEqual(await hashPassword("long enough"), saved);
  assert.equal(isOldHash(saved), false);
});

test("a password that was saved with scrypt still works", async () => {
  const salt = Buffer.alloc(16, 7);
  const saved = `${salt.toString("hex")}:${scryptSync("long enough", salt, 64, { N: 16384, r: 8, p: 5 }).toString("hex")}`;
  assert.equal(isOldHash(saved), true);
  assert.equal(await verifyPassword("long enough", saved), true);
  assert.equal(await verifyPassword("Long enough", saved), false);
});
