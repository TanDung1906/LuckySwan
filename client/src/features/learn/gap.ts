import type { State } from "../../shared/components/Lily";

export type Word = { id: number; topic: string; word: string; kind: string; sound: string; meaning: string; example: string; translation: string };
export type Topic = { number: number; topic: string; total: number; learned: number; known: number; isToday: boolean };
export type FoundWord = Word & { number: number; state: State };
export type TopicWords = Topic & { words: (Word & { learned: boolean })[] };

/** Cuts the example around the word, whatever its capitals. */
export function around({ word, example }: Pick<Word, "word" | "example">) {
  const at = example.toLowerCase().indexOf(word.toLowerCase());
  return at < 0 ? [example, "", ""] : [example.slice(0, at), example.slice(at, at + word.length), example.slice(at + word.length)];
}

/** Only the first letter of each word is left: "take part" becomes "t___ p___". */
export const hide = (word: string) => word.replace(/(?<=\p{L})\p{L}/gu, "_");
