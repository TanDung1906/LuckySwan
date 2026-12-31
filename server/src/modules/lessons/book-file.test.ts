import assert from "node:assert/strict";
import { test } from "node:test";
import { type BookQuestion, checkBook } from "./book-file.js";

const good: BookQuestion = {
  number: "U1", part: 5, stage: 3, lesson: "Verbs", kind: "choice", prompt: "It is _____ cold.", choices: ["a", "b", "c", "d"], answer: "D", accepted: [], explanation: "Vì vậy",
};

test("stops at a question that was copied wrong and says which one", () => {
  const check = (change: Partial<BookQuestion>) => () => checkBook([{ ...good, ...change }]);
  assert.equal(check({})().length, 1);
  check({ kind: "fill", choices: [], answer: null, accepted: ["very"] })();
  check({ part: 2, prompt: "Where?", choices: ["a", "b", "c"], answer: "C", set: { key: "1", audio: "1.mp3" } })();
  assert.throws(() => checkBook([good, good]), /U1: it is there twice/);
  assert.throws(check({ prompt: "It is cold." }), /one gap/);
  assert.throws(check({ part: 1, prompt: "" }), /nothing to ask/);
  assert.throws(check({ choices: ["a", "b", "c", ""] }), /missing/);
  assert.throws(check({ choices: ["a", "b", "c", "a"] }), /the same/);
  assert.throws(check({ part: 2, choices: ["a", "b", "c"], answer: "D" }), /not one of the choices/);
  assert.throws(check({ kind: "fill", accepted: ["very"] }), /no choices/);
  assert.throws(check({ explanation: " " }), /explanation/);
});
