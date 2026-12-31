export type Try = { day: number; passed: boolean }; // day counts up by one each day, in the learner's own time zone
export type Memory = { state: "new" | "once" | "known"; due: boolean };

const waits = [1, 3, 7, 16, 35]; // days until the next review, longer each time

/** A lesson is known after it went well on two different days, and stays known. A bad day only brings the next review closer. */
export function remember(tries: Try[], today: number): Memory {
  let good = 0; // how far apart the reviews are
  let best = 0;
  let dueDay = 0;
  for (const { day, passed } of tries) {
    if (!passed) {
      good = Math.min(good, 1);
      dueDay = day + 1;
    } else if (good === 0 || day >= dueDay) {
      good++;
      dueDay = day + waits[Math.min(good, waits.length) - 1];
      best = Math.max(best, good);
    } // else it is too early to count, such as a second time on the same day
  }
  return { state: best === 0 ? "new" : best === 1 ? "once" : "known", due: good > 0 && today >= dueDay };
}

/** A word or a missed question goes up one step each time it is right, and waits longer. A wrong one starts again tomorrow. */
export function afterReview(step: number, isRight: boolean) {
  return isRight ? { step: step + 1, wait: waits[Math.min(step, waits.length - 1)] } : { step: 0, wait: 1 };
}
