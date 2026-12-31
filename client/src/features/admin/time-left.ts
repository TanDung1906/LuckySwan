type Seen = { step: string; percent: number; from: number; since: number; isExact: boolean; endsAt?: number };

/** Makes a clock for one bar. It tells the time left in a step from how fast the percentage goes up: "Copying, 45%" gives "~0:12 left". */
export function makeClock() {
  let seen: Seen | undefined;
  return (text: string, now: number): string => {
    const [, step, number] = /^(.*?),? *(\d+)%$/.exec(text) ?? [];
    if (!number) return "";
    const percent = Number(number);
    if (!seen || seen.step !== step || percent < seen.percent) seen = { step, percent, from: percent, since: now, isExact: percent === 0 };
    else if (percent > seen.percent) {
      // A page that opens in the middle does not know when that part began, so it measures from the first change.
      if (!seen.isExact) seen = { step, percent, from: percent, since: now, isExact: true };
      else {
        seen.percent = percent;
        seen.endsAt = now + ((now - seen.since) * (100 - percent)) / (percent - seen.from);
      }
    }
    if (percent === 100) return "Almost done";
    if (!seen.endsAt) return "Working out the time left";
    const seconds = Math.ceil((seen.endsAt - now) / 1000);
    return seconds > 0 ? `~${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")} left` : "A little longer";
  };
}
