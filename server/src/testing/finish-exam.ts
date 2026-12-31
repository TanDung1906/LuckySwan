import { db } from "../database/pool.js";

/** The learning pages open after the first exam. This one has a single question without an answer, so the score is the lowest. */
export async function finishExam(email: string) {
  await db.query("INSERT INTO tests (certificate_id, title) SELECT id, 'Empty exam' FROM certificates WHERE name = 'TOEIC' AND NOT EXISTS (SELECT FROM tests WHERE title = 'Empty exam')");
  await db.query("INSERT INTO test_questions (test_id, question_id, position) SELECT (SELECT min(id) FROM tests WHERE title = 'Empty exam'), min(id), 1 FROM questions ON CONFLICT DO NOTHING");
  await db.query(
    `WITH paper AS (SELECT (SELECT id FROM users WHERE email = $1) AS user_id, (SELECT min(id) FROM tests WHERE title = 'Empty exam') AS test_id),
          half AS (INSERT INTO attempts (user_id, test_id, next_test_id, submitted_at) SELECT user_id, test_id, test_id, now() FROM paper RETURNING id)
     INSERT INTO attempts (user_id, test_id, after_id, submitted_at) SELECT user_id, test_id, half.id, now() FROM paper, half`,
    [email],
  );
}
