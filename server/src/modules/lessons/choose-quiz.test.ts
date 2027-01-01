import assert from "node:assert/strict";
import { test } from "node:test";
import { type Candidate, chooseQuiz, chooseReview, type Item } from "./choose-quiz.js";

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

const items = (from: string, first: number, count: number, passageId: string | null = null): Item[] =>
  Array.from({ length: count }, (_, index) => ({ from, id: String(first + index), passageId }));
const counts = (rows: Item[]) => Object.fromEntries([...new Set(rows.map((row) => row.from))].map((from) => [from, rows.filter((row) => row.from === from).length]));

test("a review takes about as many from each chosen part", () => {
  assert.deepEqual(counts(chooseReview([...items("a", 1, 30), ...items("b", 50, 30), ...items("c", 90, 30)], 10)), { a: 4, b: 3, c: 3 });
  assert.deepEqual(counts(chooseReview([...items("a", 1, 4, "7"), ...items("a", 10, 9), ...items("b", 50, 30)], 10)), { a: 5, b: 5 }, "a long text counts for its part");
});

test("a small part leaves its place to the others, and too few questions give a shorter review", () => {
  assert.deepEqual(counts(chooseReview([...items("a", 1, 2), ...items("b", 50, 30)], 10)), { a: 2, b: 8 });
  assert.equal(chooseReview([...items("a", 1, 2), ...items("b", 50, 5)], 10).length, 7);
  assert.deepEqual(chooseReview([], 10), []);
});
