/** The last question number of each TOEIC part. */
const partEnds = [6, 31, 70, 100, 130, 146, 200];

export const partOf = (number: number) => `Part ${partEnds.findIndex((end) => number <= end) + 1}`;

/** Part 2 has only three choices. */
export const labelsOf = (number: number) => (partOf(number) === "Part 2" ? ["A", "B", "C"] : ["A", "B", "C", "D"]);

/** Reads "1 A", "1. A" or "1 (A)", on separate lines or not. Throws when something is wrong. */
export function parseAnswerKey(text: string): Map<number, string> {
  const key = new Map<number, string>();
  const rest = text.replace(/(?<!\d)(\d{1,3})[\s.):-]*\(?([A-D])\)?(?![A-Za-z])/gi, (_match, digits: string, letter: string) => {
    const number = Number(digits);
    const label = letter.toUpperCase();
    if (number < 1 || number > 200) throw new Error(`There is no question ${number}`);
    if (key.has(number)) throw new Error(`Question ${number} is there twice`);
    if (!labelsOf(number).includes(label)) throw new Error(`Question ${number} has no choice ${label}`);
    key.set(number, label);
    return "";
  });
  const unknown = rest.replace(/[,;\uFEFF]/g, "").trim();
  if (unknown) throw new Error(`Cannot read this: ${unknown.slice(0, 60)}`);
  if (!key.size) throw new Error("There are no answers");
  return key;
}
