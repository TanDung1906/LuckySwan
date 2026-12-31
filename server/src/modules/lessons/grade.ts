const short: [RegExp, string][] = [
  [/\bwon't\b/g, "will not"],
  [/\b(?:can't|cannot)\b/g, "can not"],
  [/n't\b/g, " not"],
  [/'re\b/g, " are"],
  [/'ve\b/g, " have"],
  [/'ll\b/g, " will"],
  [/\bi'm\b/g, "i am"],
  [/\b(he|she|it|that|there|what|who|where)'s\b/g, "$1 is"], // shortcut: always "is", write the "has" form in the accepted answers too
];

/** What counts when a typed answer is compared: the words, not capitals, spaces, marks or short forms. */
function wordsOf(text: string) {
  let words = text.normalize("NFC").toLowerCase().replace(/[’‘`´]/g, "'");
  for (const [from, to] of short) words = words.replace(from, to);
  return words.replace(/[.,!?;:"“”]/g, " ").replace(/\s+/g, " ").trim();
}

export const isAccepted = (typed: string, accepted: string[]) => wordsOf(typed) !== "" && accepted.some((answer) => wordsOf(answer) === wordsOf(typed));
