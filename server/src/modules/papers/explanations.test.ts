import assert from "node:assert/strict";
import { test } from "node:test";
import { compareWithFile, pagesAbout } from "./explanations.js";

const question = (correct: string | null, ...problems: string[]) => ({ number: 101, prompt: "", choices: [], correct, passage: "", problems });

test("the answer key wins over the explanation file", () => {
  assert.deepEqual(compareWithFile(question("B"), "B"), question("B"));
  assert.deepEqual(compareWithFile(question("B"), "none"), question("B"));
  assert.deepEqual(compareWithFile(question("B"), "B or C"), question("B"));
  const differs = compareWithFile(question("B", "Answer A is empty."), "C");
  assert.equal(differs.correct, "B");
  assert.deepEqual(differs.problems, ["Answer A is empty.", "The answer key says B, but the explanation file says C."]);
});

test("the explanation file helps when the key was not clear, and the admin still checks it", () => {
  const helped = compareWithFile(question(null, "The answer key was not clear. Choose the answer from the picture of the key."), "C");
  assert.equal(helped.correct, "C");
  assert.equal(helped.problems.length, 1);
  assert.match(helped.problems[0], /file says C/);
  assert.equal(compareWithFile(question(null, "The answer key was not clear."), "").correct, null);
});

test("finds the pages about some questions", () => {
  const texts = ["Intro", "101\nText", "110 Text", "111 Text\nin 2026", "121 Text", "131 Text"];
  assert.deepEqual(pagesAbout(texts, 101, 110), texts.slice(0, 4));
  assert.deepEqual(pagesAbout(texts, 131, 140), texts.slice(4));
  assert.deepEqual(pagesAbout(texts, 190, 200), texts); // unknown, so everything
});
