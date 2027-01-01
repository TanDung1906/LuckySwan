import assert from "node:assert/strict";
import { test } from "node:test";
import { levelOf } from "./best.js";
import { chooseCheck, levelAfter, scoreCheck } from "./check.js";

const some = (part: string, first: number, count: number, size: number) =>
  Array.from({ length: count * size }, (_, index) => ({ id: String(first + index), part, group: `${part} ${Math.floor(index / size)}` }));
const full = [...some("Part 1", 100, 9, 1), ...some("Part 2", 200, 9, 1), ...some("Part 3", 300, 9, 3), ...some("Part 4", 400, 9, 3), ...some("Part 5", 500, 30, 1), ...some("Part 6", 600, 4, 4), ...some("Part 7", 800, 2, 4).map((row) => ({ ...row, group: `b${row.group}` })), ...some("Part 7", 900, 3, 2).map((row) => ({ ...row, group: `c${row.group}` }))];

test("the short test has 37 questions, and whole texts only", () => {
  const ids = chooseCheck(full).map(Number);
  const inPart = (part: number) => ids.filter((id) => Math.floor(id / 100) === part).length;
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(inPart), [2, 6, 6, 3, 10, 4]);
  assert.deepEqual(ids.slice(31), [800, 801, 802, 803, 900, 901], "a text with 4 questions and one with 2");
});

test("a set that does not fit is left out, and the next one is tried", () => {
  const rows = [...some("Part 7", 1, 1, 4), ...some("Part 7", 11, 1, 3).map((row) => ({ ...row, group: "b" })), ...some("Part 7", 21, 1, 2).map((row) => ({ ...row, group: "c" }))];
  assert.deepEqual(chooseCheck(rows), ["1", "2", "3", "4", "21", "22"]);
});

test("a text with 5 questions does not leave one place empty", () => {
  const rows = [5, 5, 3, 2, 4].flatMap((size, index) => some("Part 7", index * 10 + 1, 1, size).map((row) => ({ ...row, group: `t${index}` })));
  assert.equal(chooseCheck(rows).length, 6);
});

test("the first test finds the level, the next ones open one more, and none takes a level away", () => {
  assert.equal(levelAfter(3, 1, true), 3);
  assert.equal(levelAfter(1, 2, true), 2, "a learner who skipped it and learned level 1");
  assert.equal(levelAfter(4, 2, false), 3);
  assert.equal(levelAfter(2, 2, false), 2);
  assert.equal(levelAfter(1, 3, false), 3);
});

test("too few questions: it uses what there is", () => {
  assert.deepEqual(chooseCheck(some("Part 5", 1, 3, 1)), ["1", "2", "3"]);
  assert.deepEqual(chooseCheck([]), []);
});

const answers = (part: string, right: number, all: number) => Array.from({ length: all }, (_, index) => ({ part, isRight: index < right }));

test("the score weighs the parts like a full test", () => {
  const all = (share: number) => [["Part 1", 2], ["Part 2", 6], ["Part 3", 6], ["Part 4", 4], ["Part 5", 10], ["Part 6", 4], ["Part 7", 6]].flatMap(([part, count]) => answers(part as string, Math.round(share * (count as number)), count as number));
  assert.equal(scoreCheck(all(1)), 990);
  assert.equal(scoreCheck(all(0)), 10);
  assert.equal(scoreCheck([]), 0);
  assert.ok(scoreCheck(answers("Part 7", 6, 6).concat(answers("Part 5", 0, 10))) > scoreCheck(answers("Part 7", 0, 6).concat(answers("Part 5", 10, 10))));
  assert.deepEqual([0, 295, 300, 495, 500, 695, 700, 990].map(levelOf), [1, 1, 2, 2, 3, 3, 4, 4]);
});
