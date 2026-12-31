export type Kind = "choice" | "fill" | "write";
type Asked = { id: string; kind: Kind; passageId: string | null };

const NORMAL = 10; // a lesson with more questions asks other ones next time
const typed = { fill: 0.3, write: 0.2 }; // the rest are choices, when there are enough of them

/** Picks the questions of one practice from a list with the best ones first. Questions about one text stay together. */
export function choosePractice<T extends Asked>(rows: T[], size = NORMAL): T[] {
  const sets = [...new Set(rows.map((row) => row.passageId ?? `q${row.id}`))].map((key) =>
    rows.filter((row) => (row.passageId ?? `q${row.id}`) === key).sort((a, b) => Number(a.id) - Number(b.id)),
  );
  const chosen = new Set<T[]>();
  const count = (kind?: Kind) => [...chosen].filter((set) => !kind || set[0].kind === kind).reduce((sum, set) => sum + set.length, 0);
  const take = (kind: Kind, most: number) => {
    for (const set of sets) {
      if (set[0].kind !== kind || chosen.has(set)) continue;
      const isFirst = chosen.size === 0; // a long set alone is fine
      if (isFirst || (count(kind) + set.length <= most && count() + set.length <= size)) chosen.add(set);
    }
  };
  take("fill", Math.round(typed.fill * size));
  take("write", Math.round(typed.write * size));
  take("choice", size);
  take("fill", size);
  take("write", size);
  // Easy to hard: choose, then type a word, then write a sentence.
  return (["choice", "fill", "write"] as const).flatMap((kind) => [...chosen].filter((set) => set[0].kind === kind)).flat();
}
