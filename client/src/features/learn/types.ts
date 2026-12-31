export type State = "new" | "once" | "known"; // an empty leaf, a bud, a flower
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
export type CheckResult = { right: number; total: number; again: { id: number; title: string }[] };
export type Result = { right: number; total: number; passed: boolean; state: State; next: number | null };
