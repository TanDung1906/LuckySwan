import assert from "node:assert/strict";
import { test } from "node:test";
import { nextStop } from "../../shared/marks";
import { growthOf, newsOf } from "./growth";

test("the duckling leaves the egg when you study, grows with the score and is a swan at 850", () => {
  const grow = (total: number) => growthOf({ studied: [9], best: { id: "1", total, more: 0 } });
  assert.deepEqual([10, 299, 300, 500, 700, 849, 850, 990].map((total) => grow(total).stage), [1, 1, 2, 3, 4, 4, 5, 5]);
  assert.deepEqual([150, 300, 645, 990].map((total) => [grow(total).walk, grow(total).swim]), [[0.5, 0], [1, 0], [1, 0.5], [1, 1]]);
  assert.deepEqual([[], [9], [8, 9]].map((studied) => growthOf({ best: null, studied })), [{ stage: 0, walk: 0, swim: 0 }, { stage: 1, walk: 0, swim: 0 }, { stage: 1, walk: 0, swim: 0 }]);
});

test("the next stop is the first point above the score", () => {
  assert.deepEqual([0, 299, 300, 849, 850, 990].map(nextStop), [300, 300, 500, 850, 990, undefined]);
});

test("the egg opens once, and the bird moves only when the score is better", () => {
  const egg = { stage: 0, walk: 0, swim: 0 }, walking = { stage: 1, walk: 0.5, swim: 0 }, swan = { stage: 5, walk: 1, swim: 0.9 };
  assert.deepEqual([newsOf(null, swan), newsOf(egg, egg), newsOf(egg, walking), newsOf(walking, walking), newsOf(walking, swan), newsOf(swan, walking)], ["", "", "hatching", "", "moving", ""]);
});
