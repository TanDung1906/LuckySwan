import assert from "node:assert/strict";
import { test } from "node:test";
import { bestOf } from "./best.js";

test("the best of the last three exams counts", () => {
  const best = (...totals: number[]) => bestOf(totals.map((total, index) => ({ id: String(index), at: "", listening: total - 5, reading: 5 })))?.id;
  assert.deepEqual([best(), best(400), best(500, 450), best(900, 500, 620, 610), best(500, 500)], [undefined, "0", "0", "2", "1"]);
});
