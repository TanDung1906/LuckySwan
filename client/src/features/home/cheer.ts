import type { Text } from "../../shared/language";
import type { Today } from "../../shared/today";

/** What the duckling says about the last days, and the finished days in a row. */
export function cheerOf({ today, studied, done }: Pick<Today["progress"], "today" | "studied" | "done">): { text: Text; run: number } {
  const isDone = done.includes(today);
  let run = 0;
  while (done.includes((isDone ? today : today - 1) - run)) run++;
  const say = (text: Text) => ({ text, run });
  if (isDone) return say(run > 1 ? "{n} days in a row! You are doing so well." : "You finished today while the other eggs still sleep. Great work!");
  if (studied.includes(today)) return say("You have started. A little more and today gets its duckling.");
  if (run > 1) return say("{n} days in a row already. Shall we go on today?");
  if (!studied.length) return say("You have not studied yet. Start now and get your first duckling!");
  if (today - Math.max(...studied) > 2) return say("Good to see you again! One lesson is enough to start.");
  return say("A new day! The duckling is waiting for you.");
}
