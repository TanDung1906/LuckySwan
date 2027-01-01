import assert from "node:assert/strict";
import { test } from "node:test";
import { placeOf, readMistake, repair, wordsIn } from "./mistake";

test("a gap with its word becomes a sentence with a mistake", () => {
  const one = readMistake("Don't forget _____ (sign) the form.")!;
  assert.deepEqual(wordsIn(one), ["Don't", "forget", "sign", "the", "form."]);
  assert.equal(placeOf(one), 2);
  assert.equal(readMistake("_____ (feel) tired, he went to bed.")!.wrong, "Feel");
  assert.equal(readMistake("Look at the _____."), undefined);
  assert.equal(readMistake(null), undefined);
});

test("only the sentence after the change counts", () => {
  const one = readMistake("Don't forget _____ (sign) the form.")!;
  assert.equal(repair(one, 2, " to sign "), "to sign");
  assert.equal(repair(one, 1, "forget to"), "to sign");
  assert.equal(repair(one, 4, "forms"), "sign"); // another word, so the mistake is still there
  assert.equal(repair(readMistake("The windows are _____ (wash).")!, 3, "washed"), "washed");
  assert.equal(repair(readMistake("_____ (feel) tired, he slept.")!, 0, "feeling"), "feeling");
});
