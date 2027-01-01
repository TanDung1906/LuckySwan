import type { Open } from "./types";

export type Progress = { ready: boolean; learned: boolean; allLearned: boolean; level: number | null; nextTry: string | null; open: Open | null; checkIsOpen: boolean };

/** The short test finds the level, then opens the next ones. At the top, every level is open already. */
export const hasCheck = ({ level }: Progress) => level !== 4;

/** The one way that gets the red button: what is open first, then what fits how far the learner is. */
export function mainWay(progress: Progress): "lesson" | "review" | "check" | "full" {
  const { ready, learned, allLearned, level, open, checkIsOpen } = progress;
  if (ready && open) return "full";
  if (ready && checkIsOpen && hasCheck(progress)) return "check";
  if (ready && allLearned) return "full";
  if (ready && level === null) return "check";
  return learned ? "review" : "lesson";
}
