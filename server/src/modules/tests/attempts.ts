import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { storage } from "../../shared/storage.js";
import { findLessons, findPlace, getStart, isAllLearned } from "../lessons/lessons.js";
import { findNextTry, findOpenCheck } from "./level.js";
import { getScores } from "./scores.js";

type Attempt = {
  id: string;
  testId: number;
  book: string;
  number: number;
  section: "listening" | "reading";
  submitted: boolean;
  reached: number | null;
  secondsLeft: number | null;
  nextTestId: number | null;
  otherId: string | null; // the other half of the exam, once it exists
  otherOpen: boolean;
  page: string | null; // the browser page that holds it
};

export type Row = {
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

/** The half of an exam that is still open. */
async function findOpen(userId: string) {
  const { rows } = await db.query<{ id: string; section: string }>(
    `SELECT attempts.id, section FROM attempts JOIN tests ON tests.id = test_id
     WHERE user_id = $1 AND submitted_at IS NULL AND (next_test_id IS NOT NULL OR after_id IS NOT NULL) ORDER BY attempts.id DESC LIMIT 1`,
    [userId],
  );
  return rows[0] ?? null;
}

/** Whether there are papers to draw from, what is still open, the finished exams, and how far the learner is. */
export async function getTests(_req: Request, res: Response) {
  const { userId } = res.locals;
  const { rows } = await db.query<{ total: number; learned: boolean }>(
    `SELECT count(DISTINCT section)::int AS total,
       EXISTS (SELECT FROM attempts WHERE user_id = $1 AND lesson_id IS NOT NULL AND submitted_at IS NOT NULL) OR EXISTS (SELECT FROM user_words WHERE user_id = $1 AND learned_on IS NOT NULL) AS learned
     FROM tests JOIN profiles USING (certificate_id) WHERE user_id = $1 AND state = 'published'`,
    [userId],
  );
  const [open, openCheck, nextTry, scores, lessons, start] = await Promise.all([findOpen(userId), findOpenCheck(userId), findNextTry(userId), getScores(userId), findLessons(userId), getStart(userId)]);
  res.json({ ready: rows[0].total === 2, learned: rows[0].learned, allLearned: isAllLearned(lessons, scores, start), level: start || scores.length ? findPlace(lessons, scores, start).open : null, nextTry, open, checkIsOpen: openCheck !== undefined, scores: scores.reverse() });
}

/** Opens Learn and Words without a test. The learner starts at the first lesson, and can take a test later. */
export async function skipTest(_req: Request, res: Response) {
  const { rowCount } = await db.query("UPDATE profiles SET skipped_test_of = certificate_id, start_level = CASE WHEN skipped_test_of = certificate_id THEN start_level END WHERE user_id = $1 AND certificate_id IS NOT NULL", [res.locals.userId]);
  if (rowCount) res.status(204).end();
  else res.status(409).json({ error: "Choose a certificate first" });
}

/** Starts an exam with a Listening and a Reading paper drawn by chance, or goes on with the open one. */
export async function startExam(_req: Request, res: Response) {
  const { userId } = res.locals;
  // An exam cannot go on without a paper that an admin took back.
  await db.query(
    `DELETE FROM attempts USING tests WHERE user_id = $1 AND submitted_at IS NULL AND (next_test_id IS NOT NULL OR after_id IS NOT NULL)
       AND tests.id IN (test_id, next_test_id) AND state IS DISTINCT FROM 'published'`,
    [userId],
  );
  if (!(await findOpen(userId))) {
    // Papers the learner has seen least come first, and Reading comes from another test when there is one.
    // A double click must not start two exams.
    await db.query(
      `WITH papers AS (
         SELECT tests.id, section, book_id, number, random() AS chance,
           (SELECT count(*) FROM attempts WHERE attempts.user_id = $1 AND tests.id IN (test_id, next_test_id)) AS seen
         FROM tests JOIN profiles USING (certificate_id) WHERE profiles.user_id = $1 AND state = 'published')
       INSERT INTO attempts (user_id, test_id, next_test_id)
       SELECT $1, listening.id, reading.id
       FROM papers AS listening JOIN papers AS reading ON listening.section = 'listening' AND reading.section = 'reading'
       ORDER BY listening.seen + reading.seen, (listening.book_id, listening.number) IS NOT DISTINCT FROM (reading.book_id, reading.number), listening.chance, reading.chance LIMIT 1
       ON CONFLICT DO NOTHING`,
      [userId],
    );
  }
  const open = await findOpen(userId);
  if (open) res.json(open);
  else res.status(404).json({ error: "There is no test here yet" });
}

/** The user's own half of an exam. Reading lasts 75 minutes, Listening lasts as long as its sound. */
async function findAttempt(req: Request, res: Response): Promise<Attempt | undefined> {
  const id = /^\d{1,18}$/.test(String(req.params.id)) ? req.params.id : 0;
  const { rows } = await db.query<Attempt>(
    `SELECT attempts.id, attempts.test_id AS "testId", books.name AS book, tests.number, tests.section, attempts.submitted_at IS NOT NULL AS submitted, attempts.reached, attempts.page,
       attempts.next_test_id AS "nextTestId", other.id AS "otherId", other.id IS NOT NULL AND other.submitted_at IS NULL AS "otherOpen",
       CASE WHEN tests.section = 'reading' AND attempts.submitted_at IS NULL
         THEN greatest(0, extract(epoch FROM attempts.started_at + interval '75 minutes' - now()))::float END AS "secondsLeft"
     FROM attempts JOIN tests ON tests.id = attempts.test_id JOIN books ON books.id = book_id
       LEFT JOIN attempts AS other ON other.after_id = attempts.id OR other.id = attempts.after_id
     WHERE attempts.id = $1 AND attempts.user_id = $2 AND (attempts.next_test_id IS NOT NULL OR attempts.after_id IS NOT NULL) AND tests.state = 'published'`,
    [id, res.locals.userId],
  );
  if (!rows[0]) res.status(404).json({ error: "This test is not here any more" });
  return rows[0];
}

/** The same, and an open exam answers only the page that holds it. */
async function findHeld(req: Request, res: Response) {
  const attempt = await findAttempt(req, res);
  if (!attempt || attempt.submitted || attempt.page === null || attempt.page === (req.body?.page ?? req.query.page)) return attempt;
  res.status(423).json({ error: "This test is open on another page" });
}

/** The right answers leave the server only when both halves are over. */
const isDone = (attempt: Attempt) => attempt.submitted && attempt.otherId !== null && !attempt.otherOpen;

/** What a page needs to show a question, except its number, its page and the chosen letter. */
export const QUESTION = `parts.name AS part, prompt, explanation, passages.content AS text,
  passages.audio_path IS NOT NULL AS "hasAudio", passages.image_path IS NOT NULL AS "hasPicture",
  (SELECT json_agg(json_build_object('label', label, 'content', content, 'correct', is_correct) ORDER BY label) FROM options WHERE question_id = questions.id) AS choices`;

async function getSets(attempt: Attempt) {
  const { rows } = await db.query<Row>(
    `SELECT test_questions.position AS number, coalesce(passage_id::text, 'page ' || (test_questions.position - 1) / 5) AS group, chosen.label AS chosen, ${QUESTION}
     FROM test_questions JOIN questions ON questions.id = question_id JOIN parts ON parts.id = part_id
       LEFT JOIN passages ON passages.id = passage_id
       LEFT JOIN answers ON answers.question_id = questions.id AND attempt_id = $2
       LEFT JOIN options AS chosen ON chosen.id = option_id
     WHERE test_id = $1 ORDER BY test_questions.position`,
    [attempt.testId, attempt.id],
  );
  return toSets(rows, isDone(attempt));
}

/** Questions that belong on one page: they share a text or a sound. Part 5 comes in fives. The answers stay on the server until it is done. */
export function toSets(rows: Row[], done: boolean) {
  return [...new Set(rows.map((row) => row.group))].map((group) => {
    const own = rows.filter((row) => row.group === group);
    return {
      part: own[0].part,
      hasAudio: own[0].hasAudio,
      hasPicture: own[0].hasPicture,
      text: !own[0].hasAudio || done ? own[0].text : null, // what the speakers say would give the answers away
      questions: own.map((row) => {
        const onlyHeard = !done && (row.part === "Part 1" || row.part === "Part 2");
        return {
          number: row.number,
          prompt: onlyHeard ? null : row.prompt,
          chosen: row.chosen,
          correct: done ? (row.choices.find((choice) => choice.correct)?.label ?? null) : null,
          explanation: done ? row.explanation : null,
          choices: row.choices.map(({ label, content }) => ({ label, content: onlyHeard ? null : content })),
        };
      }),
    };
  });
}

export async function getAttempt(req: Request, res: Response) {
  const attempt = await findHeld(req, res);
  if (!attempt) return;
  const { id, book, number, section, reached, secondsLeft, otherId } = attempt;
  const done = isDone(attempt);
  const score = done ? (await getScores(res.locals.userId)).find((one) => one.id === (section === "reading" ? id : otherId)) : undefined;
  // Listening is handed in: the page goes on to Reading.
  res.json({ id, book, number, section, done, reached, secondsLeft, otherId, goesOn: attempt.submitted && !done, score: score ?? null, sets: await getSets(attempt) });
}

/** An answer can change until its half is over. */
export async function answerQuestion(req: Request, res: Response) {
  const { number, label } = req.body ?? {};
  if (!Number.isInteger(number) || number < 1 || number > 200 || typeof label !== "string" || !/^[A-D]$/.test(label)) {
    res.status(400).json({ error: "Choose an answer" });
    return;
  }
  const attempt = await findHeld(req, res);
  if (!attempt) return;
  // One extra minute, so an answer chosen in the last second still arrives in time.
  const { rowCount } = await db.query(
    `INSERT INTO answers (attempt_id, question_id, option_id)
     SELECT attempts.id, test_questions.question_id, options.id
     FROM attempts JOIN test_questions USING (test_id) JOIN options USING (question_id)
     WHERE attempts.id = $1 AND test_questions.position = $2 AND label = $3 AND submitted_at IS NULL
       AND ($4 = 'listening' OR started_at > now() - interval '76 minutes')
     ON CONFLICT (attempt_id, question_id) DO UPDATE SET option_id = excluded.option_id, answered_at = now()`,
    [attempt.id, number, label, attempt.section],
  );
  if (rowCount) res.status(204).end();
  else res.status(409).json({ error: "You cannot change this answer any more" });
}

/** Remembers which sound of the Listening exam plays now. */
export async function savePosition(req: Request, res: Response) {
  const number = req.body?.number;
  if (!Number.isInteger(number) || number < 1 || number > 200) {
    res.status(400).json({ error: "Send a question number" });
    return;
  }
  const attempt = await findHeld(req, res);
  if (!attempt) return;
  // Never back: a second tab must not start the sound again.
  await db.query("UPDATE attempts SET reached = greatest(reached, $2) WHERE id = $1 AND submitted_at IS NULL", [attempt.id, number]);
  res.status(204).end();
}

/** Hands in one half. After Listening, Reading starts at once, like in the real exam. */
export async function finishAttempt(req: Request, res: Response) {
  const attempt = await findHeld(req, res);
  if (!attempt) return;
  if (attempt.nextTestId) {
    const { rows } = await db.query<{ id: string }>(
      `WITH ended AS (UPDATE attempts SET submitted_at = now() WHERE id = $1 AND submitted_at IS NULL RETURNING user_id, next_test_id, id, warnings, page, page_seen_at, returns),
            started AS (INSERT INTO attempts (user_id, test_id, after_id, warnings, page, page_seen_at, returns) SELECT user_id, next_test_id, id, warnings, page, page_seen_at, returns FROM ended RETURNING id)
       SELECT id FROM started UNION ALL SELECT id FROM attempts WHERE after_id = $1`,
      [attempt.id],
    );
    res.json({ next: rows[0]?.id ?? null });
    return;
  }
  const { rowCount } = await db.query("UPDATE attempts SET submitted_at = now() WHERE id = $1 AND submitted_at IS NULL", [attempt.id]);
  if (rowCount) await log(res.locals.userId, "Finished an exam", `Reading from ${attempt.book} Test ${attempt.number}`);
  res.json({ next: null });
}

const reasons = { left: "left the test", copy: "used copy or paste", closed: "closed the test and came back" };
const MOST = 2; // warnings, and the next time it is over

/** Counts a warning, once for each key. After the last one the whole exam is handed in, also a Reading half that did not start. */
async function warn(userId: string, attemptId: string, reason: keyof typeof reasons, key: string) {
  const { rows } = await db.query<{ count: number }>(
    `WITH warned AS (UPDATE attempts SET warnings = warnings + 1, last_warning = $3, submitted_at = CASE WHEN warnings >= $2 THEN now() END
                     WHERE id = $1 AND submitted_at IS NULL AND last_warning IS DISTINCT FROM $3 RETURNING id, user_id, next_test_id, warnings),
          reading AS (INSERT INTO attempts (user_id, test_id, after_id, warnings, submitted_at) SELECT user_id, next_test_id, id, warnings, now() FROM warned WHERE warnings > $2 AND next_test_id IS NOT NULL)
     SELECT warnings AS count FROM warned`,
    [attemptId, MOST, key],
  );
  if (rows[0]) {
    const { count } = rows[0];
    await log(userId, count > MOST ? "An exam was handed in by the rules" : "A warning in an exam", `Number ${count}: ${reasons[reason]}`, "warning");
    return { count, over: count > MOST };
  }
  // It was counted before, but the answer did not reach the page.
  const again = await db.query<{ count: number }>("SELECT warnings AS count FROM attempts WHERE id = $1 AND last_warning = $2", [attemptId, key]);
  return again.rows[0] && { count: again.rows[0].count, over: again.rows[0].count > MOST };
}

const isKey = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 64;

/** The learner left the screen or used copy and paste. */
export async function warnAttempt(req: Request, res: Response) {
  const { reason, key } = req.body ?? {};
  if ((reason !== "left" && reason !== "copy") || !isKey(key)) {
    res.status(400).json({ error: "Send a reason and a key" });
    return;
  }
  const attempt = await findHeld(req, res);
  if (!attempt) return;
  const warned = await warn(res.locals.userId, attempt.id, reason, key);
  if (warned) res.json(warned);
  else res.status(409).json({ error: "This test is over" });
}

/** A page takes the exam, and says every few seconds that it is still there. Another page gets it only when this one is closed or silent. */
export async function openAttempt(req: Request, res: Response) {
  const page: unknown = req.body?.page;
  if (!isKey(page)) {
    res.status(400).json({ error: "Send a page" });
    return;
  }
  const attempt = await findAttempt(req, res);
  if (!attempt) return;
  const { rows } = await db.query<{ back: boolean; returns: number }>(
    `UPDATE attempts SET page = $2, page_seen_at = now(), returns = returns + (page IS NOT NULL AND page <> $2)::int
     WHERE id = $1 AND submitted_at IS NULL AND (page IS NULL OR page = $2 OR page_seen_at IS NULL OR page_seen_at < now() - interval '25 seconds')
     RETURNING old.page <> new.page AS back, returns`,
    [attempt.id, page],
  );
  if (!rows[0]) {
    if (attempt.submitted) res.status(409).json({ error: "This test is over" });
    else res.status(423).json({ error: "This test is open on another page" });
    return;
  }
  if (!rows[0].back) res.json({ closed: null });
  else if (rows[0].returns === 1) res.json({ closed: { count: 0, over: false } });
  else res.json({ closed: (await warn(res.locals.userId, attempt.id, "closed", page)) ?? null });
}

/** The page is closing. When its questions were covered, that is no new way out, so the next page does not count. */
export async function closeAttempt(req: Request, res: Response) {
  const attempt = await findHeld(req, res);
  if (!attempt) return;
  await db.query("UPDATE attempts SET page_seen_at = NULL, page = CASE WHEN $2 THEN NULL ELSE page END WHERE id = $1 AND submitted_at IS NULL", [attempt.id, req.body?.covered === true]);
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
