export type Score = { id: string; at: string; listening: number; reading: number };

export const totalOf = (score: Score) => score.listening + score.reading;

/** The best of the last three exams, so one bad day does not take a level away. */
export const bestOf = (scores: Score[]) => scores.slice(-3).reduce<Score | null>((best, score) => (best && totalOf(best) > totalOf(score) ? best : score), null);
