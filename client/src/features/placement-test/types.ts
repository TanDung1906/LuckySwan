export type Question = { number: number; part: string; skill: "listening" | "reading"; labels: string[]; chosen: string | null };
export type Result = {
  parts: { name: string; skill: string; total: number; correct: number }[];
  listening: number;
  reading: number;
};
export type Placement = {
  title: string;
  hasAudio: boolean;
  phase: "new" | "listening" | "reading" | "done";
  secondsIn: number | null;
  secondsLeft: number | null;
  questions: Question[];
  result?: Result;
};
