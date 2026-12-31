import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { storage } from "../../shared/storage.js";
import { estimateScore } from "./placement.js";

type Attempt = {
  id: string;
  testId: number;
  otherId: number | null;
  book: string;
  number: number;
  section: "listening" | "reading";
  part: string | null;
  done: boolean;
  reached: number | null;
  secondsLeft: number | null;
};

type Row = {
  number: number;
  part: string;
  prompt: string | null;
  explanation: string | null;
  chosen: string | null;
  choices: { label: string; content: string | null; correct: boolean }[];
  group: string;
  text: string | null;
  hasAudio: boolean;
  hasPicture: boolean;
};

/** The published papers for the user's certificate, and the last work on each of them. */
export async function getTests(_req: Request, res: Response) {
  const { rows: papers } = await db.query<{ id: number; parts: { name: string; total: number }[] }>(
    `SELECT id, book, number, section, json_agg(json_build_object('name', part, 'total', total) ORDER BY part) AS parts
     FROM (SELECT tests.id, books.name AS book, tests.number, section, parts.name AS part, count(*)::int AS total
           FROM profiles JOIN tests USING (certificate_id) JOIN books ON books.id = book_id JOIN test_questions ON test_id = tests.id
             JOIN questions ON questions.id = question_id JOIN parts ON parts.id = part_id
           WHERE profiles.user_id = $1 AND tests.state = 'published' GROUP BY tests.id, books.name, parts.name) AS counted
     GROUP BY id, book, number, section ORDER BY book, number, section`,
    [res.locals.userId],
  );
  const { rows: attempts } = await db.query<{ id: string; testId: number; part: string | null; open: boolean; correct: number }>(
    `SELECT DISTINCT ON (test_id, part_id, submitted_at IS NULL) attempts.id, test_id AS "testId", parts.name AS part, submitted_at IS NULL AS open,
       (SELECT count(*)::int FROM answers JOIN options ON options.id = option_id WHERE attempt_id = attempts.id AND is_correct) AS correct
     FROM attempts LEFT JOIN parts ON parts.id = part_id WHERE user_id = $1
     ORDER BY test_id, part_id, submitted_at IS NULL, started_at DESC`,
    [res.locals.userId],
  );
  res.json({
    tests: papers.map((paper) => {
      const own = attempts.filter((attempt) => attempt.testId === paper.id);
      const workOn = (part: string | null, total: number) => {
        const last = own.find((attempt) => attempt.part === part && !attempt.open);
        return {
          open: own.some((attempt) => attempt.part === part && attempt.open),
          // During an open exam nothing tells how many answers are right.
          last: last ? { id: last.id, correct: last.correct, score: part ? null : estimateScore(last.correct, total) } : null,
        };
      };
      const total = paper.parts.reduce((sum, part) => sum + part.total, 0);
      return { ...paper, total, exam: workOn(null, total), parts: paper.parts.map((part) => ({ ...part, ...workOn(part.name, part.total) })) };
    }),
  });
}

/** Starts an exam, or practice of one part. Work that is still open goes on. */
export async function startAttempt(req: Request, res: Response) {
  const part = req.body?.part ?? null;
  if (part !== null && (typeof part !== "string" || !/^Part [1-7]$/.test(part))) {
    res.status(400).json({ error: "Choose a part" });
    return;
  }
  const testId = /^\d{1,9}$/.test(String(req.params.id)) ? Number(req.params.id) : 0;
  // A double click must not start two attempts.
  await db.query(
    `INSERT INTO attempts (user_id, test_id, part_id)
     SELECT DISTINCT $1::bigint, tests.id, CASE WHEN $3::text IS NOT NULL THEN parts.id END
     FROM tests JOIN test_questions ON test_id = tests.id JOIN questions ON questions.id = question_id JOIN parts ON parts.id = part_id
     WHERE tests.id = $2 AND state = 'published' AND ($3::text IS NULL OR parts.name = $3)
     ON CONFLICT DO NOTHING`,
    [res.locals.userId, testId, part],
  );
  const { rows } = await db.query<{ id: string }>(
    `SELECT attempts.id FROM attempts JOIN tests ON tests.id = test_id LEFT JOIN parts ON parts.id = part_id
     WHERE user_id = $1 AND test_id = $2 AND parts.name IS NOT DISTINCT FROM $3 AND submitted_at IS NULL AND state = 'published'`,
    [res.locals.userId, testId, part],
  );
  if (rows[0]) res.json(rows[0]);
  else res.status(404).json({ error: "This test is not here any more" });
}

/** The user's own attempt. Reading exams last 75 minutes, Listening lasts as long as its sound. */
async function findAttempt(req: Request, res: Response): Promise<Attempt | undefined> {
  const id = /^\d{1,18}$/.test(String(req.params.id)) ? req.params.id : 0;
  const { rows } = await db.query<Attempt>(
    `SELECT attempts.id, test_id AS "testId", books.name AS book, tests.number, tests.section, parts.name AS part, submitted_at IS NOT NULL AS done, reached,
       (SELECT id FROM tests AS other WHERE other.book_id = tests.book_id AND other.number = tests.number AND other.section <> tests.section AND other.state = 'published') AS "otherId",
       CASE WHEN tests.section = 'reading' AND part_id IS NULL AND submitted_at IS NULL
         THEN greatest(0, extract(epoch FROM started_at + interval '75 minutes' - now()))::float END AS "secondsLeft"
     FROM attempts JOIN tests ON tests.id = test_id JOIN books ON books.id = book_id LEFT JOIN parts ON parts.id = part_id
     WHERE attempts.id = $1 AND user_id = $2 AND tests.state = 'published'`,
    [id, res.locals.userId],
  );
  if (!rows[0]) res.status(404).json({ error: "This test is not here any more" });
  return rows[0];
}

/** Questions that belong on one page: they share a text or a sound. Part 5 comes in fives. */
async function getSets(attempt: Attempt) {
  const { rows } = await db.query<Row>(
    `SELECT test_questions.position AS number, parts.name AS part, prompt, explanation, passages.content AS text,
       coalesce(passage_id::text, 'page ' || (test_questions.position - 1) / 5) AS group,
       passages.audio_path IS NOT NULL AS "hasAudio", passages.image_path IS NOT NULL AS "hasPicture", chosen.label AS chosen,
       (SELECT json_agg(json_build_object('label', label, 'content', content, 'correct', is_correct) ORDER BY label) FROM options WHERE question_id = questions.id) AS choices
     FROM test_questions JOIN questions ON questions.id = question_id JOIN parts ON parts.id = part_id
       LEFT JOIN passages ON passages.id = passage_id
       LEFT JOIN answers ON answers.question_id = questions.id AND attempt_id = $2
       LEFT JOIN options AS chosen ON chosen.id = option_id
     WHERE test_id = $1 AND ($3::text IS NULL OR parts.name = $3) ORDER BY test_questions.position`,
    [attempt.testId, attempt.id, attempt.part],
  );
  const groups = [...new Set(rows.map((row) => row.group))].map((group) => rows.filter((row) => row.group === group));
  // The right answers leave the server only when the exam is over, or when a practice question has its answer.
  const isOpen = (row: Row) => attempt.done || (attempt.part !== null && row.chosen !== null);
  return groups.map((group) => ({
    part: group[0].part,
    hasAudio: group[0].hasAudio,
    hasPicture: group[0].hasPicture,
    // What the speakers say would give the answers away.
    text: attempt.section === "reading" || group.every(isOpen) ? group[0].text : null,
    questions: group.map((row) => {
      const open = isOpen(row);
      const onlyHeard = !open && (row.part === "Part 1" || row.part === "Part 2");
      return {
        number: row.number,
        prompt: onlyHeard ? null : row.prompt,
        chosen: row.chosen,
        correct: open ? (row.choices.find((choice) => choice.correct)?.label ?? null) : null,
        explanation: open ? row.explanation : null,
        choices: row.choices.map(({ label, content }) => ({ label, content: onlyHeard ? null : content })),
      };
    }),
  }));
}

export async function getAttempt(req: Request, res: Response) {
  const attempt = await findAttempt(req, res);
  if (!attempt) return;
  const sets = await getSets(attempt);
  const questions = sets.flatMap((set) => set.questions);
  const correct = questions.filter((question) => question.correct && question.chosen === question.correct).length;
  res.json({ ...attempt, sets, score: attempt.done && !attempt.part ? estimateScore(correct, questions.length) : null });
}

/** An exam answer can change until the end. A practice answer counts once, then its set comes back with the explanation. */
export async function answerQuestion(req: Request, res: Response) {
  const { number, label } = req.body ?? {};
  if (!Number.isInteger(number) || number < 1 || number > 200 || typeof label !== "string" || !/^[A-D]$/.test(label)) {
    res.status(400).json({ error: "Choose an answer" });
    return;
  }
  const attempt = await findAttempt(req, res);
  if (!attempt) return;
  // One extra minute, so an answer chosen in the last second still arrives in time.
  const { rowCount } = await db.query(
    `INSERT INTO answers (attempt_id, question_id, option_id)
     SELECT attempts.id, questions.id, options.id
     FROM attempts JOIN test_questions USING (test_id) JOIN questions ON questions.id = test_questions.question_id JOIN options ON options.question_id = questions.id
     WHERE attempts.id = $1 AND test_questions.position = $2 AND label = $3 AND submitted_at IS NULL
       AND (attempts.part_id = questions.part_id OR attempts.part_id IS NULL AND ($4 = 'listening' OR started_at > now() - interval '76 minutes'))
     ON CONFLICT (attempt_id, question_id) DO UPDATE SET option_id = excluded.option_id, answered_at = now() WHERE $5`,
    [attempt.id, number, label, attempt.section, attempt.part === null],
  );
  if (!rowCount) res.status(409).json({ error: "You cannot change this answer any more" });
  else if (attempt.part) res.json((await getSets(attempt)).find((set) => set.questions.some((question) => question.number === number)));
  else res.status(204).end();
}

/** Remembers which sound of the Listening exam plays now. */
export async function savePosition(req: Request, res: Response) {
  const number = req.body?.number;
  if (!Number.isInteger(number) || number < 1 || number > 200) {
    res.status(400).json({ error: "Send a question number" });
    return;
  }
  const attempt = await findAttempt(req, res);
  if (!attempt) return;
  // Never back: a second tab must not start the sound again.
  await db.query("UPDATE attempts SET reached = greatest(reached, $2) WHERE id = $1 AND submitted_at IS NULL", [attempt.id, number]);
  res.status(204).end();
}

export async function finishAttempt(req: Request, res: Response) {
  const attempt = await findAttempt(req, res);
  if (!attempt) return;
  const { rowCount } = await db.query("UPDATE attempts SET submitted_at = now() WHERE id = $1 AND submitted_at IS NULL", [attempt.id]);
  if (rowCount && !attempt.part) await log(res.locals.userId, "Finished an exam", `${attempt.book} Test ${attempt.number} ${attempt.section}`);
  res.status(204).end();
}

/** The sound or picture of a question. The path comes from the database, never from the address. */
export const sendMedia = (kind: "audio" | "image") => async (req: Request, res: Response) => {
  const attempt = await findAttempt(req, res);
  if (!attempt) return;
  const number = /^\d{1,3}$/.test(String(req.params.number)) ? Number(req.params.number) : 0;
  const { rows } = await db.query<{ path: string | null }>(
    `SELECT passages.${kind}_path AS path FROM test_questions JOIN questions ON questions.id = question_id JOIN passages ON passages.id = passage_id
     WHERE test_id = $1 AND position = $2`,
    [attempt.testId, number],
  );
  if (rows[0]?.path) res.set("Cache-Control", "private, max-age=3600").sendFile(rows[0].path, { root: storage });
  else res.status(404).json({ error: "This file is not here" });
};
