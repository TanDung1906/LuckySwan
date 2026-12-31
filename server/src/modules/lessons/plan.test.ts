import assert from "node:assert/strict";
import { test } from "node:test";
import { bigReview, finishedDays } from "./plan.js";

const day = (date: string) => (Date.parse(date) - Date.parse("2000-01-01")) / 86_400_000;

test("weekdays have no big review", () => {
  for (const date of ["2026-12-28", "2026-12-31", "2027-01-01"]) assert.equal(bigReview(day(date)), null, date);
});

test("a weekend goes over its week, from Monday", () => {
  for (const date of ["2027-01-09", "2027-01-10"]) assert.deepEqual(bigReview(day(date)), { kind: "week", from: day("2027-01-04"), saturday: day("2027-01-09") }, date);
  assert.equal(bigReview(day("2027-01-02"))?.kind, "week"); // Friday was New Year
});

test("the last weekend goes over everything since the last weekend of the month before", () => {
  for (const date of ["2027-01-30", "2027-01-31"]) assert.deepEqual(bigReview(day(date)), { kind: "month", from: day("2026-12-28"), saturday: day("2027-01-30") }, date);
  // Saturday is in July, but Sunday is already in August: the month ended a week before.
  assert.equal(bigReview(day("2027-07-31"))?.kind, "week");
  assert.equal(bigReview(day("2027-07-24"))?.kind, "month");
});

test("a day is finished with a new lesson and a new topic, or with the big review", () => {
  assert.deepEqual(finishedDays([10, 11, 13, null], [10, 12, 13, null], [10, 11, 12, 13, 14, 15], [15]), [10, 13, 15]);
  assert.deepEqual(finishedDays([10, 11, 13, null], [10, 11], [10, 11, 12, 13], []), [10, 11, 13], "no new words are left after day 11");
  assert.deepEqual(finishedDays([10], [10], [10, 11], []), [10, 11], "everything is learned");
  assert.deepEqual(finishedDays([null], [10], [10], []), []);
});
