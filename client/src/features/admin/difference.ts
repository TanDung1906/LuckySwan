/** Takes apart 'Two readings of the text differ: "a b" or "a c".' from the server. "at" is the first word that differs. */
export function splitDifference(problem: string) {
  const [, title, one, two] = /^(.+?): "(.*)" or "(.*)"\.$/s.exec(problem) ?? [];
  if (!title) return undefined;
  const [first, second] = [one.split(" "), two.split(" ")];
  const at = first.findIndex((word, index) => word !== second[index]);
  return { title, first, second, at: at < 0 ? first.length : at };
}

/** Where the word that differs is in the saved text: its start and end. Nothing when the text was already fixed. */
export function findDifference(text: string, problem: string): [number, number] | undefined {
  const found = splitDifference(problem);
  if (!found) return undefined;
  // The server leaves out table lines, dashes, <br> and the space before a comma, so they may stand between the words.
  const words = found.first.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replaceAll("'", "['’‘]").replace(/(?<!^)\\?[?.,;:!]/g, "\\s*$&"));
  const gap = "(?:<br\\s*/?>|[^\\p{L}\\p{N}])*?";
  const at = Math.min(found.at, words.length - 1); // a word is missing at the end, so show the last one
  const before = words.slice(0, at).map((word) => word + gap).join("");
  const after = words.slice(at + 1).map((word) => gap + word).join("");
  const match = new RegExp(`(?<![\\p{L}\\p{N}])(${before})(${words[at]})${after}(?![\\p{L}\\p{N}])`, "u").exec(text);
  if (!match) return undefined;
  const start = match.index + match[1].length;
  if (/[\p{L}\p{N}_★☆]/u.test(match[2])) return [start, start + match[2].length];
  // One small mark is hard to see, so show its whole line.
  const end = text.indexOf("\n", start);
  return [text.lastIndexOf("\n", start) + 1, end < 0 ? text.length : end];
}
