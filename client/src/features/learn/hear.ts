export type Heard = { text: string; before: string }; // `before` is the space or the mark in front of the word

/** The words to type, one after another. The marks between them are shown, not typed. */
export function wordsToHear(sentence: string): { words: Heard[]; end: string } {
  const words: Heard[] = [];
  let done = 0;
  for (const { 0: text, index } of sentence.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)) {
    words.push({ text, before: sentence.slice(done, index) });
    done = index + text.length;
  }
  return { words, end: sentence.slice(done) };
}

const plain = (text: string) => text.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^\p{L}\p{N}']/gu, "");
export const isSame = (typed: string, text: string) => plain(typed) === plain(text);

/** Which words of the sentence belong to the word the learner studies. `before` is the part in front of it. */
export function isStudied(words: Heard[], before: string, word: string) {
  let at = 0;
  return words.map(({ text, before: gap }) => {
    const start = at + gap.length;
    at = start + text.length;
    return start < before.length + word.length && at > before.length;
  });
}
