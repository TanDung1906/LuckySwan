import assert from "node:assert/strict";
import { test } from "node:test";
import { makeClock } from "./time-left";

test("counts down from the real speed, and starts again for the next step or test", () => {
  const timeLeft = makeClock();
  assert.equal(timeLeft("Checking the files", 0), "");
  assert.equal(timeLeft("Step, 0%", 0), "Working out the time left");
  assert.equal(timeLeft("Step, 25%", 30_000), "~1:30 left");
  assert.equal(timeLeft("Step, 25%", 31_000), "~1:29 left"); // goes on between two answers
  assert.equal(timeLeft("Step, 50%", 40_000), "~0:40 left"); // faster now
  assert.equal(timeLeft("Step, 50%", 90_000), "A little longer");
  assert.equal(timeLeft("Step, 100%", 95_000), "Almost done");
  assert.equal(timeLeft("Step, 0%", 100_000), "Working out the time left");
  assert.equal(timeLeft("Next, 10%", 101_000), "Working out the time left");
});

test("a page that opens in the middle measures from the first change", () => {
  const timeLeft = makeClock();
  assert.equal(timeLeft("Step, 40%", 0), "Working out the time left");
  assert.equal(timeLeft("Step, 60%", 100), "Working out the time left"); // 40% was reached long before
  assert.equal(timeLeft("Step, 80%", 10_100), "~0:10 left");
});
