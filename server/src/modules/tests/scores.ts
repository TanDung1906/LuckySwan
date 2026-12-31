import { db } from "../../database/pool.js";
import type { Score } from "./best.js";

/** shortcut: a straight line from 5 to 495, use the paper's own score table once we have one */
export const estimateScore = (correct: number, total: number) => (total ? Math.max(5, Math.round(((correct / total) * 495) / 5) * 5) : 0);

/** Every exam the user finished for their certificate, the first one first. The id is the Reading half. */
export async function getScores(userId: string): Promise<Score[]> {
  const { rows } = await db.query<{ id: string; at: string; section: "listening" | "reading"; total: number; correct: number }>(
    `SELECT last.id, last.submitted_at AS at, tests.section, count(*)::int AS total, count(*) FILTER (WHERE is_correct)::int AS correct
     FROM attempts AS last JOIN attempts AS half ON half.id IN (last.id, last.after_id) JOIN tests ON tests.id = half.test_id
       JOIN profiles ON profiles.user_id = last.user_id AND profiles.certificate_id = tests.certificate_id
       JOIN test_questions ON test_questions.test_id = tests.id
       LEFT JOIN answers ON answers.attempt_id = half.id AND answers.question_id = test_questions.question_id LEFT JOIN options ON options.id = option_id
     WHERE last.user_id = $1 AND last.after_id IS NOT NULL AND last.submitted_at IS NOT NULL
     GROUP BY last.id, tests.section ORDER BY last.submitted_at, last.id`,
    [userId],
  );
  return [...new Set(rows.map((row) => row.id))].map((id) => {
    const score = (section: string) => {
      const half = rows.find((row) => row.id === id && row.section === section);
      return estimateScore(half?.correct ?? 0, half?.total ?? 0);
    };
    return { id, at: rows.find((row) => row.id === id)!.at, listening: score("listening"), reading: score("reading") };
  });
}
