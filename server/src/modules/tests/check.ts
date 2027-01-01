import { estimateScore } from "./best.js";

type Candidate = { id: string; part: string; group: string };

/** How many questions of each part the short test has, for 15 to 20 minutes. */
const plan: Record<string, number> = { "Part 1": 2, "Part 2": 6, "Part 3": 6, "Part 4": 3, "Part 5": 10, "Part 6": 4, "Part 7": 6 };
/** How many each part has in a full test, so the short one weighs them the same. */
const weights = {
  listening: { "Part 1": 6, "Part 2": 25, "Part 3": 39, "Part 4": 30 },
  reading: { "Part 5": 30, "Part 6": 16, "Part 7": 54 },
};

/** Picks the questions from a list in a random order. Questions about one text or sound come together, or not at all. */
export function chooseCheck(rows: Candidate[]): string[] {
  return Object.entries(plan).flatMap(([part, most]) => {
    const groups = new Map<string, string[]>();
    for (const row of rows) if (row.part === part) groups.set(row.group, [...(groups.get(row.group) ?? []), row.id]);
    return fill([...groups.values()].map((ids) => ids.sort((a, b) => Number(a) - Number(b))), most);
  });
}

/** The first groups that give exactly this many, or else as many as they can. Taking the first that fit could stop at 5 of 6. */
function fill(groups: string[][], most: number): string[] {
  const best: (string[] | undefined)[] = [[]]; // by how many questions
  for (const ids of groups) {
    for (let count = most; count >= ids.length; count--) {
      const before = best[count - ids.length];
      if (before && !best[count]) best[count] = [...before, ...ids];
    }
    if (best[most]) break;
  }
  return best.findLast(Boolean) ?? [];
}

/** The level after the short test. The first one finds the level, later ones open the next. Nobody ever falls back. */
export function levelAfter(found: number, now: number, isFirst: boolean) {
  if (found <= now) return now;
  return isFirst ? found : now + 1;
}

/** What a full test would give, from the share of right answers in each part. A part without questions does not count. */
export function scoreCheck(answers: { part: string; isRight: boolean }[]) {
  const half = (parts: Record<string, number>) => {
    let share = 0;
    let all = 0;
    for (const [part, weight] of Object.entries(parts)) {
      const own = answers.filter((one) => one.part === part);
      if (!own.length) continue;
      share += (weight * own.filter((one) => one.isRight).length) / own.length;
      all += weight;
    }
    return estimateScore(share, all);
  };
  return half(weights.listening) + half(weights.reading);
}
