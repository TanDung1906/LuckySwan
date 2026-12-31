export type BigReview = { kind: "week" | "month"; from: number; saturday: number };

// Days count up from 1 January 2000, which was a Saturday.
const weekday = (day: number) => (day + 6) % 7; // 0 is Sunday
const month = (day: number) => new Date(Date.UTC(2000, 0, 1 + day)).getUTCMonth();
const isLastSunday = (sunday: number) => month(sunday + 7) !== month(sunday);

/** On Saturday and Sunday the learner goes over the whole week, and on the last weekend of a month over the whole month. */
export function bigReview(today: number): BigReview | null {
  if (weekday(today) !== 6 && weekday(today) !== 0) return null;
  const sunday = weekday(today) === 0 ? today : today + 1;
  let before = sunday - 7; // the Sunday the last review ended on
  if (isLastSunday(sunday)) while (!isLastSunday(before)) before -= 7;
  return { kind: isLastSunday(sunday) ? "month" : "week", from: before + 1, saturday: sunday - 1 };
}

/** A day is finished with one new lesson and one new topic of words, or with the big review of a weekend.
 * `news` has the day each one was first finished, null for those still to learn. When nothing new is left, any study that day is enough.
 * shortcut: lessons or words added later take such days back, keep the finished days in a table if that happens. */
export function finishedDays(lessons: (number | null)[], topics: (number | null)[], studied: number[], bigReviews: number[]) {
  const has = (news: (number | null)[]) => {
    const days = news.filter((day) => day !== null);
    const end = days.length === news.length ? Math.max(...days) : Infinity;
    return (day: number) => days.includes(day) || day > end;
  };
  const [hasLesson, hasTopic] = [has(lessons), has(topics)];
  return studied.filter((day) => (hasLesson(day) && hasTopic(day)) || bigReviews.includes(day));
}
