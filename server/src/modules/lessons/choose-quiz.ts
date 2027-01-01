export type Candidate = { id: string; passageId: string | null; from: "own" | "due" | "old" };

/** Questions about one text stay together, in the order of the text. The set with the best question comes first. */
const toSets = <T extends { id: string; passageId: string | null }>(rows: T[]): T[][] =>
  [...new Set(rows.map((row) => row.passageId ?? `q${row.id}`))].map((key) =>
    rows.filter((row) => (row.passageId ?? `q${row.id}`) === key).sort((a, b) => Number(a.id) - Number(b.id)),
  );

const SIZE = 6; // about three minutes
const OLD = 2;

/** Picks a quick check from a list with the best ones first: this lesson, then one or two old questions, missed ones before others.
 * Questions about one text stay together. What one side has too little of comes from the other. */
export function chooseQuiz(rows: Candidate[], size = SIZE): string[] {
  const own = rows.filter((row) => row.from === "own");
  const old = [...rows.filter((row) => row.from === "due"), ...rows.filter((row) => row.from === "old")];
  const sets = toSets(own).flat();
  const fromOld = Math.min(old.length, Math.max(OLD, size - sets.length));
  return [...sets.slice(0, size - fromOld), ...old.slice(0, fromOld)].map((row) => row.id);
}

export type Item = { from: string; id: string; passageId: string | null }; // `from` is the lesson or the topic of words

/** Picks a review from lists with the best ones first. Every chosen lesson or topic gives about as many, and one that is empty leaves its place to the others. */
export function chooseReview<T extends Item>(rows: T[], size: number): T[] {
  const lines = [...new Set(rows.map((row) => row.from))].map((from) => ({ sets: toSets(rows.filter((row) => row.from === from)), given: 0 }));
  const chosen: T[] = [];
  while (chosen.length < size) {
    const [line] = lines.filter((one) => one.sets.length).sort((a, b) => a.given - b.given);
    if (!line) break;
    const set = line.sets.shift()!.slice(0, size - chosen.length);
    line.given += set.length;
    chosen.push(...set);
  }
  return chosen;
}
