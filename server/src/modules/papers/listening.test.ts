import assert from "node:assert/strict";
import { test } from "node:test";
import { checkListening, notInFile, type Paper, partOf, type Script, scriptPages, scriptParts, setOf } from "./listening.js";

const choices = { a: "one", b: "two", c: "three", d: "four" };
const numbers = (from: number) => Array.from({ length: 101 - from }, (_, index) => from + index);
const prompt = (number: number) => (number <= 6 ? "" : number === 62 ? "Look at the graphic. When is it?" : `Question ${number}?`);
const paper = (): Paper => ({
  questions: numbers(32).map((number) => ({ number, prompt: prompt(number), ...choices })),
  pictures: [1, 2, 3, 4, 5, 6, 62].map((number) => ({ page: 3, number, top: 10, left: 10, bottom: 500, right: 500 })),
});
const script = (): Script => ({
  questions: numbers(1).map((number) => ({ number, prompt: prompt(number), ...choices, answer: "A", explanation: "x" })),
  talks: numbers(32).filter((number) => setOf(number) === number).map((first) => ({ first, text: "M: Hello there.\nW: Good morning." })),
});
const file = `M: Hello there. W: Good\n12\nmorning. one two three four ${numbers(7).map(prompt).join(" ")}`;
const key = new Map(numbers(1).map((number) => [number, "A"]));
const check = (change: { paper?: Paper; script?: Script; key?: Map<number, string>; audio?: (number: number) => boolean } = {}) =>
  checkListening(change.paper ?? paper(), change.script ?? script(), file, change.key ?? key, change.audio ?? (() => true));
const problems = (...args: Parameters<typeof check>) => Object.fromEntries(check(...args).filter((one) => one.problems.length).map((one) => [one.number, one.problems]));

test("every number has its part and set, and no request cuts a set in two", () => {
  assert.deepEqual([6, 7, 31, 32, 70, 71].map(partOf), ["Part 1", "Part 2", "Part 2", "Part 3", "Part 3", "Part 4"]);
  assert.deepEqual([5, 32, 34, 35, 70, 71, 100].map(setOf), [5, 32, 32, 35, 68, 71, 98]);
  assert.deepEqual(scriptParts.map(([first, last], index) => [setOf(first) === first, last + 1 === (scriptParts[index + 1]?.[0] ?? 101)]), scriptParts.map(() => [true, true]));
});

test("a complete test has no problems, three choices in Part 2 and one picture for a set", () => {
  const all = check();
  assert.deepEqual(problems(), {});
  assert.deepEqual([all[0].choices.length, all[6].choices.length, all[31].choices.length], [4, 3, 4]);
  assert.deepEqual([all[61], all[63], all[64]].map((one) => Boolean(one.picture)), [true, true, false]);
  assert.equal(all[33].passage, all[31].passage);
});

test("says what is missing", () => {
  assert.match(problems({ paper: { ...paper(), pictures: [] } })[1][0], /picture is missing/);
  assert.deepEqual(Object.keys(problems({ paper: { ...paper(), pictures: [] } })), ["1", "2", "3", "4", "5", "6", "62"]);
  assert.deepEqual(problems({ audio: (number) => number !== 40 }), { 40: ["The audio is missing."] });
  assert.deepEqual(problems({ script: { ...script(), talks: script().talks.slice(1) } }), { 32: ["The script of this talk is missing."] });
  const without = { ...script(), questions: script().questions.filter(({ number }) => number !== 9 && number !== 50) };
  assert.deepEqual(problems({ script: without }), { 9: ["The AI did not find this question."], 50: ["Only the book has this question, it was not found in the script."] });
  assert.match(problems({ key: new Map([...key].filter(([number]) => number !== 8)) })[8][0], /answer key was not clear/);
});

test("says where the book, the script and the AI differ", () => {
  const changed = paper();
  changed.questions[0].b = "too";
  assert.deepEqual(problems({ paper: changed }), { 32: ['The book and the script differ in answer B: "too" or "two".'] });
  const dotted = paper();
  dotted.questions[0].b = "two.";
  assert.deepEqual(problems({ paper: dotted }), {});
  const invented = script();
  invented.questions[6].prompt = "Question 7 please?";
  invented.talks[1].text = "M: Hello there. I like tea.";
  assert.deepEqual(Object.keys(problems({ script: invented })), ["7", "35"]);
});

test("finds a sentence word for word, also over a page break", () => {
  assert.equal(notInFile("M: Hello there.\nW: Good morning.", file), undefined);
  assert.equal(notInFile("She’s here.", "she's here"), undefined);
  assert.equal(notInFile("Hello. Good evening.", file), "Good evening.");
});

test("finds the pages of a set, and does not trust page numbers", () => {
  const texts = ["1\n2\n(A) x", "2\n7\nWhere", "3\n32-34\nM: Hi", "4\n32. Who", "5\n35-37\nW: No"];
  assert.deepEqual(scriptPages(texts, 32, 34), texts.slice(1, 5));
  assert.deepEqual(scriptPages(texts, 1, 6), texts.slice(0, 2));
  assert.deepEqual(scriptPages(texts, 90, 92), texts);
});
