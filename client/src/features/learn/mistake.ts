export type Mistake = { before: string; wrong: string; after: string };

/** "She _____ (study) English." becomes a sentence with a mistake: "She study English." */
export function readMistake(prompt: string | null): Mistake | undefined {
  const [, before, base, after] = /^([^\n]*?)_{3,} ?\(([A-Za-z]+)\)([^\n]*)$/.exec(prompt ?? "") ?? [];
  return base ? { before, wrong: before ? base : base[0].toUpperCase() + base.slice(1), after } : undefined;
}

export const wordsIn = ({ before, wrong, after }: Mistake) => `${before}${wrong}${after}`.split(" ");
export const placeOf = ({ before }: Mistake) => before.split(" ").length - 1;

/** What stands in the gap after the learner changed one word. Another word is fine when the sentence comes out right: "forget" to "forget to". Otherwise the wrong word is still there. */
export function repair(mistake: Mistake, at: number, typed: string) {
  const { before, wrong, after } = mistake;
  const fixed = wordsIn(mistake).map((word, index) => (index === at ? word.replace(/[\p{L}\p{N}'’-]+/u, () => typed.trim()) : word)).join(" ");
  const isOnlyGap = fixed.startsWith(before) && fixed.endsWith(after) && fixed.length > before.length + after.length;
  return isOnlyGap ? fixed.slice(before.length, fixed.length - after.length).trim() || wrong : wrong;
}
