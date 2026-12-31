import assert from "node:assert/strict";
import { test } from "node:test";
import { type Candidate, chooseQuiz } from "./choose-quiz.js";

const some = (from: Candidate["from"], first: number, count: number, passageId: string | null = null): Candidate[] =>
  Array.from({ length: count }, (_, index) => ({ id: String(first + index), passageId, from }));

test("four questions of the lesson, then two old ones", () => {
  assert.deepEqual(chooseQuiz([...some("old", 50, 9), ...some("own", 1, 9)]), ["1", "2", "3", "4", "50", "51"]);
});

test("a missed question that is due comes before other old ones", () => {
  assert.deepEqual(chooseQuiz([...some("old", 50, 9), ...some("own", 1, 9), ...some("due", 90, 1)]).slice(4), ["90", "50"]);
});

test("the first lesson has no old questions, so it fills the check alone", () => {
  assert.deepEqual(chooseQuiz(some("own", 1, 9)), ["1", "2", "3", "4", "5", "6"]);
});

test("too few questions: old ones fill the gap, and then there are just fewer", () => {
  assert.deepEqual(chooseQuiz([...some("own", 1, 2), ...some("old", 50, 9)]), ["1", "2", "50", "51", "52", "53"]);
  assert.deepEqual(chooseQuiz([...some("own", 1, 2), ...some("old", 50, 1)]), ["1", "2", "50"]);
  assert.deepEqual(chooseQuiz([]), []);
});

test("questions about one text stay together, in the order of the text", () => {
  const [first, second, third] = some("own", 10, 3, "7");
  assert.deepEqual(chooseQuiz([third, ...some("own", 1, 4), first, second]), ["10", "11", "12", "1", "2", "3"]);
});
