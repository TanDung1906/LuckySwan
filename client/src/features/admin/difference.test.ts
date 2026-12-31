import assert from "node:assert/strict";
import { test } from "node:test";
import { findDifference, splitDifference } from "./difference";

test("finds the first word that differs", () => {
  const found = splitDifference('Two readings of the text differ: ": 9035768 Date: Saturday, June" or ": 9035768 Date Saturday, June".')!;
  assert.equal(found.title, "Two readings of the text differ");
  assert.deepEqual([found.first[found.at], found.second[found.at]], ["Date:", "Date"]);
  const longer = splitDifference('Two readings of answer A differ: "the plan" or "the plan now".')!;
  assert.deepEqual([longer.first[longer.at], longer.second[longer.at]], [undefined, "now"]);
  assert.equal(splitDifference("The answer key says B, but the explanation file says D."), undefined);
});

test("finds the word in the saved text, also between table lines, and not after it is fixed", () => {
  const marked = (text: string, one: string, two: string) => {
    const place = findDifference(text, `Two readings of the text differ: "${one}" or "${two}".`);
    return place && [place[0], text.slice(...place)];
  };
  assert.deepEqual(marked("at noon. A gift card at many stores. — [3] —.", "gift card at many stores.", "gift card usable at many"), [21, "at"]);
  assert.equal(marked("A gift card usable at many stores.", "gift card at many stores.", "gift card usable at many"), undefined);
  assert.deepEqual(marked("| From: | Maya <m.r@interm.com> |\n| Date: | March 30 |", "Maya m.r@interm.com Date: March", "Maya m.r@inter.com Date: March"), [16, "m.r@interm.com"]);
  assert.deepEqual(marked("Kim’s e-mail , now", "Kim's e mail, now", "Kim's e mails, now"), [8, "mail ,"]);
  assert.deepEqual(marked("the plan", "the plan", "the plan now"), [4, "plan"]);
  assert.deepEqual(marked("| Name | Shop |\n|:---|:---|\n| Kim | Oak |", "Name Shop : : Kim", "Name Shop Kim Oak"), [16, "|:---|:---|"]);
  assert.equal(marked("", "nothing", "a b"), undefined);
});
