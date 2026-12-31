import type { Text } from "./language";

export type Score = { id: string; at: string; listening: number; reading: number };

/** What the learner does today, and how far they are. Old things come first, and a weekend goes over the week or the month. */
export type Today = {
  review: { kind: "day" | "week" | "month"; waits: boolean; done: boolean };
  words: { number: number; topic: string; total: number; left: number } | null;
  lesson: { id: number; title: string; done: boolean } | null;
  quiz: { id: number; title: string } | null; // the quick check of the lesson of today, while it waits
  progress: {
    best: { id: string; total: number; more: number } | null; // the best of the last three tests, and how much more than the first test
    level: number; // 1 to 4, from the best score, or from the lessons when there is none
    lessons: number; // learned at least once
    words: number;
    // days count up from 1 January 2000
    today: number;
    studied: number[];
    done: number[]; // a new lesson and a new topic, or the big review of a weekend
  };
};

export const reviewNames: Record<"day" | "week" | "month", Text> = { day: "Check old lessons", week: "Review of the week", month: "Review of the month" };
