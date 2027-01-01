import assert from "node:assert/strict";
import { test } from "node:test";
import { isSame, isStudied, wordsToHear } from "./hear";

test("a sentence is typed word by word, without its marks", () => {
  const { words, end } = wordsToHear("It's a part-time job, isn't it?");
  assert.deepEqual(words.map(({ text }) => text), ["It's", "a", "part", "time", "job", "isn't", "it"]);
  assert.equal(words.map(({ before, text }) => before + text).join("") + end, "It's a part-time job, isn't it?");
  assert.ok(isSame("IT’S", "It's") && isSame("job,", "job") && !isSame("its", "It's") && !isSame("", "a"));
});

test("the studied word is found in the sentence", () => {
  const { words } = wordsToHear("Please take part in the survey.");
  assert.deepEqual(isStudied(words, "Please ", "take part in"), [false, true, true, true, false, false]);
  assert.deepEqual(isStudied(wordsToHear("He applied.").words, "He ", "applied"), [false, true]);
});
