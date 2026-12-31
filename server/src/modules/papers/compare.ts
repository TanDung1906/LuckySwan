import type { PageInfo } from "./outline.js";

export type ReadQuestion = { number: number; prompt: string; a: string; b: string; c: string; d: string };
export type ReadGroup = { passages: string[]; questions: ReadQuestion[] };
export type Checked = {
  number: number;
  prompt: string;
  choices: string[];
  correct: string | null;
  passage: string; // empty in Part 5
  problems: string[];
};

export const clean = (text: string) =>
  text
    .replace(/_{2,}/g, "____") // every blank looks the same
    .replace(/[—–_-]+\s*\[(\d)\]\s*[—–_-]+/g, "— [$1] —")
    .trim();
export const cleanChoice = (text: string) => clean(text).replace(/^\(?[A-D][).]\s+/, "");

/** Only the words and the stars of a review count. Curly quotes, line breaks, table lines and a space before "?" may differ. */
const words = (text: string) =>
  text.replace(/^[ |:-]*-{2,}[ |:-]*$/gm, " ").replace(/[’‘]/g, "'").replace(/<br\s*\/?>/g, " ").replace(/\s+([?.,;:!])/g, "$1").match(/[\p{L}\p{N}$%@.,:;?!'&/+]+|[★☆]+|____|\[\d\]/gu) ?? [];

export function firstDifference(one: string, two: string): string | undefined {
  const [a, b] = [words(one), words(two)];
  const at = a.findIndex((word, index) => word !== b[index]);
  if (at < 0 && a.length === b.length) return undefined;
  const from = at < 0 ? a.length : at;
  const near = (list: string[]) => list.slice(Math.max(0, from - 2), from + 3).join(" ") || "nothing";
  return `"${near(a)}" or "${near(b)}"`;
}

/** True when every question printed on these pages was read, with its text after Part 5. */
export function hasEverything(groups: ReadGroup[], pages: PageInfo[]): boolean {
  const found = byNumber(groups);
  return pages.every(({ first, last }) => {
    for (let number = first; last && number <= last; number++) {
      const one = found.get(number);
      if (!one || (number > 130 && !one.passage)) return false;
    }
    return true;
  });
}

function byNumber(groups: ReadGroup[]) {
  const found = new Map<number, { question: ReadQuestion; passage: string; twice: boolean }>();
  for (const { passages, questions } of groups) {
    const passage = passages.map(clean).filter(Boolean).join("\n\n---\n\n");
    for (const question of questions) {
      found.set(question.number, { question, passage, twice: found.has(question.number) });
    }
  }
  return found;
}

/** Compares two readings of the same pages, and the answer key. Always returns all 100 Reading questions. */
export function checkReading(one: ReadGroup[], two: ReadGroup[], key: Map<number, string>): Checked[] {
  const [first, second] = [byNumber(one), byNumber(two)];
  const checkedPassages = new Set<string>();
  return Array.from({ length: 100 }, (_, index) => {
    const number = 101 + index;
    const correct = key.get(number) ?? null;
    const problems: string[] = [];
    if (!correct) problems.push("The answer key was not clear. Choose the answer from the picture of the key.");
    const main = first.get(number) ?? second.get(number);
    if (!main) return { number, prompt: "", choices: ["", "", "", ""], correct, passage: "", problems: ["The AI did not find this question.", ...problems] };

    const read = ({ prompt, a, b, c, d }: ReadQuestion) => [clean(prompt.replace(/-{3,}/g, "____")), ...[a, b, c, d].map(cleanChoice)];
    const [prompt, ...choices] = read(main.question);
    if (!prompt && !isPart6(number)) problems.push("The question is empty.");
    choices.forEach((choice, at) => choice || problems.push(`Answer ${"ABCD"[at]} is empty.`));
    if (main.twice) problems.push(`Two questions were read as number ${number}.`);
    if (number > 130 && !main.passage) problems.push("The text for this question is missing.");

    const other = first.has(number) ? second.get(number) : undefined;
    if (!other) problems.push("Only one of two readings found this question.");
    else {
      const names = ["the question", "answer A", "answer B", "answer C", "answer D"];
      const again = read(other.question);
      [prompt, ...choices].forEach((text, at) => {
        if (at === 0 && isPart6(number)) return; // the question is a blank in the text
        const difference = firstDifference(text, again[at]);
        if (difference) problems.push(`Two readings of ${names[at]} differ: ${difference}.`);
      });
      if (!checkedPassages.has(main.passage)) {
        checkedPassages.add(main.passage); // say it once, on the first question of the text
        const difference = firstDifference(main.passage, other.passage);
        if (difference) problems.push(`Two readings of the text differ: ${difference}.`);
      }
    }
    return { number, prompt: isPart6(number) ? "" : prompt, choices, correct, passage: main.passage, problems };
  });
}

export const isPart6 = (number: number) => number > 130 && number <= 146;

/** Reads "101B 102A" from two readings of one key page. Answers that differ are left out. */
export function parseKey(one: string, two: string): Map<number, string> {
  const read = (text: string) => new Map([...text.matchAll(/(\d{1,3})\W*([A-D])(?![A-Za-z])/g)].map((match) => [Number(match[1]), match[2]]));
  const again = read(two);
  return new Map([...read(one)].filter(([number, answer]) => again.get(number) === answer));
}

type Box = { top: number; left: number; bottom: number; right: number };
/** A box on a page, from 0 to 1000, that is large enough to be real. */
export const isBox = ({ top, left, bottom, right }: Box) => top >= 0 && left >= 0 && bottom <= 1000 && right <= 1000 && bottom - top >= 30 && right - left >= 30;

/** The table with a small margin. A box that makes no sense is left out, then the admin sees the whole page. */
export function toKeyBox(box: Box): number[] | undefined {
  if (!isBox(box)) return undefined;
  const { top, left, bottom, right } = box;
  return [Math.max(0, top - 10), Math.max(0, left - 10), Math.min(1000, bottom + 10), Math.min(1000, right + 10)];
}
