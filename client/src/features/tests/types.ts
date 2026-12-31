import type { Score } from "../../shared/today";

export type Open = { id: string; section: "listening" | "reading" };

export type Question = {
  number: number;
  prompt: string | null;
  chosen: string | null;
  correct: string | null; // empty until the learner may see it
  explanation: string | null;
  choices: { label: string; content: string | null }[];
};
export type QuestionSet = { part: string; hasAudio: boolean; hasPicture: boolean; text: string | null; questions: Question[] };
/** One half of an exam. */
export type AttemptData = {
  id: string;
  book: string;
  number: number;
  section: "listening" | "reading";
  done: boolean; // both halves are over
  goesOn: boolean; // Listening is over, Reading is not
  otherId: string | null; // the other half, once it exists
  reached: number | null;
  secondsLeft: number | null;
  score: Score | null;
  sets: QuestionSet[];
};
