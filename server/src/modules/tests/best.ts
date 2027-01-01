export type Score = { id: string; at: string; listening: number; reading: number };

export const totalOf = (score: Score) => score.listening + score.reading;

/** shortcut: a straight line from 5 to 495, use the paper's own score table once we have one */
export const estimateScore = (correct: number, total: number) => (total ? Math.max(5, Math.round(((correct / total) * 495) / 5) * 5) : 0);

/** From 1, beginner, to 4, advanced. */
export const levelOf = (total: number) => (total < 300 ? 1 : total < 500 ? 2 : total < 700 ? 3 : 4);

/** The best of the last three exams, so one bad day does not take a level away. */
export const bestOf = (scores: Score[]) => scores.slice(-3).reduce<Score | null>((best, score) => (best && totalOf(best) > totalOf(score) ? best : score), null);
