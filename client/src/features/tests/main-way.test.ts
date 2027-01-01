import assert from "node:assert/strict";
import { test } from "node:test";
import { hasCheck, mainWay, type Progress } from "./main-way";

test("the red button follows the learner", () => {
  const all = (more: Partial<Progress>): Progress => ({ ready: true, learned: false, allLearned: false, level: null, nextTry: null, open: null, checkIsOpen: false, ...more });
  const at = (more: Partial<Progress>) => mainWay(all(more));
  assert.equal(at({}), "check");
  assert.equal(at({ learned: true }), "check", "no level yet");
  assert.equal(at({ level: 1 }), "lesson");
  assert.equal(at({ level: 1, learned: true }), "review");
  assert.equal(at({ level: 1, learned: true, allLearned: true }), "full");
  assert.equal(at({ checkIsOpen: true, level: 1, learned: true }), "check");
  assert.equal(at({ open: { id: "1", section: "reading" } as Progress["open"] }), "full", "its clock is running");
  assert.equal(at({ ready: false }), "lesson");
  assert.deepEqual([{}, { level: 3 }, { level: 4 }].map((more) => hasCheck(all(more))), [true, true, false]);
});
