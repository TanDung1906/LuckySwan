import assert from "node:assert/strict";
import { test } from "node:test";
import { checkReading, firstDifference, hasEverything, parseKey, toKeyBox, type ReadGroup, type ReadQuestion } from "./compare.js";

const question = (number: number, change: Partial<ReadQuestion> = {}): ReadQuestion => ({
  number,
  prompt: number > 130 && number <= 146 ? "" : `Question _______ ${number}`,
  a: "one",
  b: "two",
  c: "three",
  d: "four",
  ...change,
});
const paper = (change: Record<number, Partial<ReadQuestion>> = {}, passage = "Dear Kim,\nthe room is ready."): ReadGroup[] =>
  Array.from({ length: 100 }, (_, index) => ({ passages: index < 30 ? [] : [passage], questions: [question(101 + index, change[101 + index])] }));
const key = new Map(Array.from({ length: 100 }, (_, index) => [101 + index, "A"]));
const problemsOf = (one: ReadGroup[], two = paper(), answers = key) =>
  Object.fromEntries(checkReading(one, two, answers).filter(({ problems }) => problems.length).map(({ number, problems }) => [number, problems]));

test("equal readings have no problems, and small marks do not count", () => {
  assert.deepEqual(problemsOf(paper()), {});
  assert.deepEqual(problemsOf(paper({ 105: { a: "(A) one", prompt: "Question --- 105" } })), {});
  assert.equal(checkReading(paper({ 105: { a: "(A) one" } }), paper(), key)[4].choices[0], "one");
  assert.deepEqual(problemsOf(paper({ 160: { prompt: "Question ____ 160 ?" } }), paper({ 160: { prompt: "Question ____ 160?" } })), {});
  assert.deepEqual(problemsOf(paper({}, "Dear Kim, the room is ready.")), {});
});

test("says what is missing", () => {
  const without = paper().filter(({ questions }) => questions[0].number !== 120);
  assert.deepEqual(problemsOf(without, without), { 120: ["The AI did not find this question."] });
  assert.deepEqual(problemsOf(without), { 120: ["Only one of two readings found this question."] });
  assert.match(problemsOf(paper({ 110: { c: "" } }))[110][0], /Answer C is empty/);
  assert.match(problemsOf(paper(), paper(), new Map([...key].filter(([number]) => number !== 150)))[150][0], /answer key/);
  assert.match(problemsOf(paper({}, ""), paper({}, ""))[131][0], /text for this question is missing/);
  assert.match(problemsOf([...paper(), { passages: [], questions: [question(101)] }])[101][0], /Two questions/);
});

test("says where two readings differ", () => {
  assert.deepEqual(problemsOf(paper({ 102: { b: "too" } })), { 102: ['Two readings of answer B differ: "too" or "two".'] });
  const texts = problemsOf(paper({}, "Dear Kim, the room is not ready."));
  assert.deepEqual(Object.keys(texts), ["131"]); // once for a shared text
});

test("the key keeps only answers read the same way twice", () => {
  assert.deepEqual([...parseKey("101 (B) 102A 103C", "101B, 102 (A), 103D")], [[101, "B"], [102, "A"]]);
});

test("knows when an answer from the AI is not complete", () => {
  const pages = [{ page: 1, first: 0, last: 0, sets: [] }, { page: 2, first: 131, last: 132, sets: [] }];
  const group = (passages: string[], ...numbers: number[]) => ({ passages, questions: numbers.map((number) => question(number)) });
  assert.equal(hasEverything([group(["Text"], 131, 132)], pages), true);
  assert.equal(hasEverything([group(["Text"], 131)], pages), false);
  assert.equal(hasEverything([group([], 131, 132)], pages), false);
  assert.equal(hasEverything([group([], 101)], [{ page: 1, first: 101, last: 101, sets: [] }]), true);
});

test("the key is cut out with a margin, or shown whole when the box is wrong", () => {
  assert.deepEqual(toKeyBox({ top: 5, left: 500, bottom: 480, right: 995 }), [0, 490, 490, 1000]);
  assert.equal(toKeyBox({ top: 480, left: 0, bottom: 5, right: 500 }), undefined);
  assert.equal(toKeyBox({ top: 0, left: 0, bottom: 1400, right: 500 }), undefined);
});

test("the line under a table head does not count, the words in the table do", () => {
  const table = (line: string, shop = "Oak") => `| Name | Shop |\n${line}\n| Kim | ${shop} |`;
  assert.equal(firstDifference(table("| :--- | :---: |"), table("|---|---|")), undefined);
  assert.equal(firstDifference(table("| :--- | :--- |"), "Name Shop\nKim Oak"), undefined);
  assert.match(firstDifference(table("| :--- | :--- |"), table("|---|---|", "Elm"))!, /Oak.*Elm/);
});

test("a different number of stars is a difference", () => {
  assert.equal(firstDifference("May 18 ★★★★☆", "May 18 ★★★★☆"), undefined);
  assert.equal(firstDifference("May 18 ★★★★☆ Good", "May 18 ★★★★★ Good"), '"May 18 ★★★★☆ Good" or "May 18 ★★★★★ Good"');
});
