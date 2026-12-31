import assert from "node:assert/strict";
import { test } from "node:test";
import { isAccepted } from "./grade.js";

test("capitals, spaces, marks and short forms do not matter, words do", () => {
  const accepted = ["She does not work on Sundays."];
  for (const typed of ["she doesn't work on sundays", " She  doesn’t work on Sundays!", "She does not work on Sundays"]) assert.equal(isAccepted(typed, accepted), true, typed);
  for (const typed of ["She do not work on Sundays.", "She does not works on Sundays.", "She not work on Sundays", "", " . "]) assert.equal(isAccepted(typed, accepted), false, typed);
  assert.equal(isAccepted("I can't", ["I cannot"]), true);
  assert.equal(isAccepted("The boss's car", ["The boss car"]), false);
  assert.equal(isAccepted("well known", ["good", "well known"]), true);
});
