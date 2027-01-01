import type { State } from "../../shared/components/Lily";

export type LessonItem = { id: number; level: number; stage: number; group: string; title: string; ready: boolean; state: State; due: boolean };
export type LessonBody = {
  intro: string;
  cards: { word: string; note: string; examples: string[] }[];
  details?: { title: string; text: string; examples?: string[] }[];
  mistakes?: { wrong: string; right: string; why: string }[];
  tip: string;
};
export type LessonData = { id: number; title: string; body: LessonBody };
export type Question = {
  id: string;
  kind: "choice" | "fill" | "write";
  prompt: string | null; // empty when it is only heard, or when the gap is in the text
  hasMistake: boolean; // the word in brackets is a clear mistake when it fills the gap
  answered: boolean | null; // true when it was right
  choices: { label: string; content: string | null }[];
  passage: { id: string; text: string | null; hasAudio: boolean; hasPicture: boolean } | null;
};
export type Answer = {
  isRight: boolean;
  correct: string; // a letter, or the words to type
  explanation: string | null;
  heard: { prompt: string | null; choices: (string | null)[] } | null; // what the speaker said in Part 1 and 2
  script: string | null;
};
export type Quiz = { id: string; questions: Question[] };
export type CheckResult = { right: number; total: number; again: { id: number; title: string }[]; topics?: { number: number; topic: string }[] }; // lessons and topics of words to look at again
export type Result = { right: number; total: number; passed: boolean; state: State; next: number | null };
