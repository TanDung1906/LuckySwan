import type { QuestionSet } from "./types";

/** Where an open test goes on: after the last page with an answer, or on it while something there is still empty. */
export function resumeAt(sets: QuestionSet[]) {
  const last = sets.map((set) => set.questions.some((question) => question.chosen)).lastIndexOf(true);
  if (last < 0) return 0;
  return Math.min(sets.length - 1, sets[last].questions.every((question) => question.chosen) ? last + 1 : last);
}
