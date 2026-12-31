import assert from "node:assert/strict";
import { test } from "node:test";
import { growthOf } from "./growth";

test("the duckling leaves the egg when you study, grows with the score and is a swan at 850", () => {
  const grow = (total: number) => growthOf({ studied: [9], best: { id: "1", total, more: 0 } });
  assert.deepEqual([10, 299, 300, 500, 700, 849, 850, 990].map((total) => grow(total).stage), [1, 1, 2, 3, 4, 4, 5, 5]);
  assert.deepEqual([grow(495).way, grow(990).way], [0.5, 1]);
  assert.deepEqual([[], [9], [8, 9]].map((studied) => growthOf({ best: null, studied })), [{ stage: 0, way: 0 }, { stage: 1, way: 0 }, { stage: 1, way: 0 }]);
});
