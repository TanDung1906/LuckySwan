import type { Request, Response } from "express";
import { db } from "../../database/pool.js";

export async function getOverview(_req: Request, res: Response) {
  const [counts, work, parts, errors] = await Promise.all([
    db.query(
      `SELECT (SELECT count(*)::int FROM tests WHERE state = 'published') AS published,
         (SELECT count(*)::int FROM questions JOIN test_questions ON question_id = questions.id JOIN tests ON tests.id = test_id WHERE book_id IS NOT NULL) AS questions,
         (SELECT count(*)::int FROM questions WHERE problems <> '{}') AS "toCheck",
         (SELECT count(*)::int FROM users WHERE blocked_at IS NULL) AS users,
         (SELECT count(*)::int FROM users WHERE blocked_at IS NOT NULL) AS inactive,
         (SELECT count(*)::int FROM messages WHERE done_at IS NULL) AS messages`,
    ),
    db.query(
      `SELECT tests.id, title, state, progress,
         (SELECT count(*)::int FROM test_questions JOIN questions ON questions.id = question_id WHERE test_id = tests.id AND problems <> '{}') AS problems
       FROM tests WHERE state IN ('working', 'stopped', 'failed', 'review') ORDER BY tests.id`,
    ),
    db.query(
      `SELECT parts.name, count(tests.id)::int AS questions
       FROM parts JOIN certificates ON certificates.id = certificate_id AND certificates.name = 'TOEIC'
         LEFT JOIN questions ON part_id = parts.id LEFT JOIN test_questions ON question_id = questions.id
         LEFT JOIN tests ON tests.id = test_id AND book_id IS NOT NULL
       GROUP BY parts.id ORDER BY parts.name`,
    ),
    db.query("SELECT count(*)::int AS errors FROM logs WHERE level = 'error' AND at > now() - interval '7 days'"),
  ]);
  res.json({ ...counts.rows[0], work: work.rows, parts: parts.rows, errors: errors.rows[0].errors });
}

const pageSize = 50;

/** Newest first. "before" is the last id the page already shows. */
export async function getLogs(req: Request, res: Response) {
  const search = String(req.query.search ?? "").replaceAll("\0", "").slice(0, 100);
  const level = ["info", "warning", "error"].find((one) => one === req.query.level) ?? null;
  const before = /^\d{1,18}$/.test(String(req.query.before)) ? String(req.query.before) : null;
  const { rows } = await db.query(
    `SELECT logs.id, at, level, action, detail, email FROM logs LEFT JOIN users ON users.id = user_id
     WHERE ($1::text IS NULL OR level = $1) AND ($2::bigint IS NULL OR logs.id < $2)
       AND strpos(lower(concat_ws(' ', action, detail, email)), lower($3)) > 0
     ORDER BY logs.id DESC LIMIT $4`,
    [level, before, search, pageSize + 1],
  );
  res.json({ logs: rows.slice(0, pageSize), more: rows.length > pageSize });
}
