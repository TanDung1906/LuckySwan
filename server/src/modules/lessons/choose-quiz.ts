export type Candidate = { id: string; passageId: string | null; from: "own" | "due" | "old" };

const SIZE = 6; // about three minutes
const OLD = 2;

/** Picks a quick check from a list with the best ones first: this lesson, then one or two old questions, missed ones before others.
 * Questions about one text stay together. What one side has too little of comes from the other. */
export function chooseQuiz(rows: Candidate[], size = SIZE): string[] {
  const own = rows.filter((row) => row.from === "own");
  const old = [...rows.filter((row) => row.from === "due"), ...rows.filter((row) => row.from === "old")];
  const sets = [...new Set(own.map((row) => row.passageId ?? `q${row.id}`))].flatMap((key) =>
    own.filter((row) => (row.passageId ?? `q${row.id}`) === key).sort((a, b) => Number(a.id) - Number(b.id)),
  );
  const fromOld = Math.min(old.length, Math.max(OLD, size - sets.length));
  return [...sets.slice(0, size - fromOld), ...old.slice(0, fromOld)].map((row) => row.id);
}
