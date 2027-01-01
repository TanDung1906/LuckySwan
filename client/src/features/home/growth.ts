import { marks, MOST } from "../../shared/marks";
import type { Today } from "../../shared/today";

/** Where these points are on the water. It begins at the first point, 0, and ends at 1. */
export const swimOf = (points: number) => Math.max(0, (points - marks[0]) / (MOST - marks[0]));

export type Growth = { stage: number; walk: number; swim: number };

/** How big the duckling is (0 is in the egg, 1 walks on the shore, 2 swims, 5 is a swan), how far it walked to the water and how far it swam (0 to 1). Only tests move it. */
export function growthOf({ best, studied }: Pick<Today["progress"], "best" | "studied">): Growth {
  const total = best?.total ?? 0;
  const inEgg = total < marks[0] && !studied.length;
  return { stage: inEgg ? 0 : 1 + marks.filter((mark) => total >= mark).length, walk: Math.min(1, total / marks[0]), swim: swimOf(total) };
}

/** What to show when the learner comes back: the egg opens, the bird moves on, or nothing is new. */
export function newsOf(before: Growth | null, now: Growth) {
  if (!before) return "";
  if (now.stage > 0 && before.stage === 0) return "hatching";
  return now.walk > before.walk || now.swim > before.swim ? "moving" : "";
}
