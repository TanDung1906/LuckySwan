import assert from "node:assert/strict";
import { test } from "node:test";
import { resumeAt } from "./resume";
import type { QuestionSet } from "./types";

test("an open test goes on after the last answer", () => {
  const sets = (...pages: string[]) => pages.map((page) => ({ questions: [...page].map((one) => ({ chosen: one === "-" ? null : one })) })) as QuestionSet[];
  assert.equal(resumeAt(sets("-", "-")), 0);
  assert.equal(resumeAt(sets("A", "-", "BC", "--")), 3);
  assert.equal(resumeAt(sets("A", "B-", "--")), 1);
  assert.equal(resumeAt(sets("A", "B")), 1);
});
