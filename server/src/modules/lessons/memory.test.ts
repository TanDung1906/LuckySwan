import assert from "node:assert/strict";
import { test } from "node:test";
import { afterReview, remember } from "./memory.js";

const good = (day: number) => ({ day, passed: true });
const bad = (day: number) => ({ day, passed: false });

test("a lesson is known after two good days, not two good times on one day", () => {
  assert.deepEqual(remember([], 10), { state: "new", due: false });
  assert.deepEqual(remember([bad(10)], 11), { state: "new", due: false });
  assert.deepEqual(remember([good(10)], 10), { state: "once", due: false });
  assert.deepEqual(remember([good(10), good(10)], 10), { state: "once", due: false });
  assert.deepEqual(remember([good(10)], 11), { state: "once", due: true });
  assert.deepEqual(remember([good(10), good(11)], 11), { state: "known", due: false });
});

test("reviews move further apart, and an early one does not count", () => {
  const known = [good(10), good(11)];
  assert.equal(remember(known, 13).due, false);
  assert.equal(remember(known, 14).due, true);
  assert.equal(remember([...known, good(12)], 14).due, true);
  assert.equal(remember([...known, good(14)], 20).due, false);
  assert.equal(remember([...known, good(14)], 21).due, true);
  const long = [...known, good(14), good(21), good(37), good(72)];
  assert.equal(remember(long, 106).due, false);
  assert.equal(remember(long, 107).due, true);
});

test("a bad review keeps the flower open, and brings the next review closer", () => {
  assert.deepEqual(remember([good(10), good(11), bad(14)], 14), { state: "known", due: false });
  assert.deepEqual(remember([good(10), good(11), bad(14)], 15), { state: "known", due: true });
  assert.deepEqual(remember([good(10), good(11), bad(14), good(15)], 17), { state: "known", due: false });
  assert.deepEqual(remember([good(10), good(11), bad(14), good(15)], 18), { state: "known", due: true });
  assert.deepEqual(remember([good(10), bad(11)], 12), { state: "once", due: true });
});

test("a word waits longer each time it is right, and starts again when it is wrong", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 9].map((step) => afterReview(step, true).wait), [1, 3, 7, 16, 35, 35]);
  assert.deepEqual(afterReview(1, true), { step: 2, wait: 3 });
  assert.deepEqual(afterReview(4, false), { step: 0, wait: 1 });
});
