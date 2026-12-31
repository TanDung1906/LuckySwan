import assert from "node:assert/strict";
import { test } from "node:test";
import { around, hide } from "./gap";

test("the word is found in its example and hidden but for the first letters", () => {
  assert.deepEqual(around({ word: "take part in", example: "Take part in the survey today." }), ["", "Take part in", " the survey today."]);
  assert.deepEqual(around({ word: "party", example: "Both parties agreed." }), ["Both parties agreed.", "", ""]);
  assert.equal(hide("Take part in"), "T___ p___ i_");
  assert.equal(hide("time-consuming"), "t___-c________");
});
