import assert from "node:assert/strict";
import { test } from "node:test";
import { cheerOf } from "./cheer";

test("the duckling looks at the last days", () => {
  const cheer = (studied: number[], done: number[]) => { const { text, run } = cheerOf({ today: 100, studied, done }); return `${run} ${text.slice(0, 18)}`; };
  assert.equal(cheer([], []), "0 Learn your first w");
  assert.equal(cheer([100], []), "0 You have started. ");
  assert.equal(cheer([100], [100]), "1 You finished today");
  assert.equal(cheer([98, 99, 100], [98, 99, 100]), "3 {n} days in a row!");
  assert.equal(cheer([98, 99], [98, 99]), "2 {n} days in a row ");
  assert.equal(cheer([98], [98]), "0 A new day! The duc");
  assert.equal(cheer([97], [97]), "0 Good to see you ag");
});
