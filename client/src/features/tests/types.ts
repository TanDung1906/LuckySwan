type Work = { open: boolean; last: { id: string; correct: number; score: number | null } | null };
export type Paper = {
  id: number;
  book: string;
  number: number;
  section: "listening" | "reading";
  total: number;
  exam: Work;
  parts: (Work & { name: string; total: number })[];
};

export type Question = {
  number: number;
  prompt: string | null;
  chosen: string | null;
  correct: string | null; // empty until the learner may see it
  explanation: string | null;
  choices: { label: string; content: string | null }[];
};
export type QuestionSet = { part: string; hasAudio: boolean; hasPicture: boolean; text: string | null; questions: Question[] };
export type AttemptData = {
  id: string;
  testId: number;
  otherId: number | null; // the other half of the same test
  book: string;
  number: number;
  section: "listening" | "reading";
  part: string | null; // empty for an exam
  done: boolean;
  reached: number | null;
  secondsLeft: number | null;
  score: number | null;
  sets: QuestionSet[];
};
