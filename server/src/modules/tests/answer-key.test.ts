import assert from "node:assert/strict";
import { test } from "node:test";
import { labelsOf, parseAnswerKey, partOf } from "./answer-key.js";

test("puts each number in its TOEIC part", () => {
  const ends = [1, 6, 7, 31, 32, 70, 71, 100, 101, 130, 131, 146, 147, 200].map(partOf);
  assert.deepEqual(ends, [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7].map((part) => `Part ${part}`));
  assert.equal(labelsOf(7).length, 3);
});

test("reads the usual ways to write an answer key", () => {
  assert.deepEqual([...parseAnswerKey("1 A\r\n2. b\n3) (C)\n101 D, 102-A")], [[1, "A"], [2, "B"], [3, "C"], [101, "D"], [102, "A"]]);
});

test("refuses a key with a mistake", () => {
  for (const text of ["", "1 A 1 B", "7 D", "201 A", "0 A", "5 E", "1 A\n2", "hello", "1234 A"]) {
    assert.throws(() => parseAnswerKey(text), Error, text);
  }
});
