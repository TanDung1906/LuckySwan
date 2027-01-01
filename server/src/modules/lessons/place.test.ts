import assert from "node:assert/strict";
import { test } from "node:test";

process.env.DATABASE_URL ??= "postgres://nobody@127.0.0.1:1/none"; // the file with these rules also opens the pool, but nothing is asked here
const { findPlace, isAllLearned } = await import("./lessons.js");

test("a full test opens the levels up to its points, and nothing closes again", () => {
  const lessons = [1, 2, 3, 4].map((level) => ({ level, state: "new" as const, ready: true }));
  const score = (half: number) => ({ id: "1", at: "", listening: half, reading: half });
  const place = (halves: number[], start: number | null, learned = 0) => findPlace(lessons.map((one) => (one.level <= learned ? { ...one, state: "once" } : one)), halves.map(score), start);
  assert.deepEqual(place([], null), { fits: 1, open: 1 });
  assert.deepEqual(place([5], null), { fits: 1, open: 1 }, "an empty paper opens nothing");
  assert.deepEqual(place([300], null), { fits: 3, open: 3 });
  assert.deepEqual(place([5], 3), { fits: 1, open: 3 }, "the short test opened three");
  assert.deepEqual(place([400, 5, 5, 5], null), { fits: 1, open: 4 }, "an old good test still counts");
  assert.deepEqual(place([5], null, 1), { fits: 1, open: 2 }, "the lessons of level 1 are learned");
  assert.deepEqual(place([], 2, 4), { fits: 4, open: 4 });
});

test("all is learned when no lesson from the own level up is new", () => {
  const lesson = (level: number, state: "new" | "once" | "known", ready = true) => ({ level, state, ready });
  const some = [lesson(1, "new"), lesson(2, "once"), lesson(3, "known"), lesson(4, "new", false)];
  assert.equal(isAllLearned(some, [], null), false);
  assert.equal(isAllLearned(some, [], 2), true, "easier ones and unwritten ones do not count");
  assert.equal(isAllLearned([...some, lesson(4, "new")], [], 2), false);
  assert.equal(isAllLearned([], [], null), false);
});
