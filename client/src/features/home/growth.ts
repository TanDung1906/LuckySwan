import type { Today } from "../../shared/today";

/** Points of a full test where the duckling gets bigger. A swan has 850. */
export const marks = [300, 500, 700, 850];
/** The most a test can give, at the end of the lake. */
export const MOST = 990;

/** How big the duckling is (0 is in the egg, 1 walks on the shore, 2 swims, 5 is a swan), and how far it is on its way (0 to 1). Only tests move it. */
export function growthOf({ best, studied }: Pick<Today["progress"], "best" | "studied">) {
  const total = best?.total ?? 0;
  const inEgg = total < marks[0] && !studied.length;
  return { stage: inEgg ? 0 : 1 + marks.filter((mark) => total >= mark).length, way: total / MOST };
}
