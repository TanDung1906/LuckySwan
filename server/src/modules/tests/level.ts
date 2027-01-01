import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { findLessons, findPlace, getStart } from "../lessons/lessons.js";
import { log } from "../../shared/log.js";
import { storage } from "../../shared/storage.js";
import { BAN } from "../notices/notices.js";
import { QUESTION, type Row, toSets } from "./attempts.js";
import { levelOf } from "./best.js";
import { chooseCheck, levelAfter, scoreCheck } from "./check.js";
import { getScores } from "./scores.js";

const idOf = (req: Request) => (/^\d{1,18}$/.test(String(req.params.id)) ? req.params.id : 0);
const MINE = "quizzes.id = $1 AND quizzes.user_id = $2 AND quizzes.kind = 'level'";

const MOST = 3; // tests in one day

/** The day of the next try, when it is not today: after the last test of a day, or after a second empty paper. */
export async function findNextTry(userId: string) {
  const { rows } = await db.query<{ day: string }>(
    `SELECT to_char(day, 'YYYY-MM-DD') AS day FROM (
       SELECT today, greatest(
         (SELECT today + 1 FROM quizzes WHERE user_id = $1 AND kind = 'level' AND (finished_at AT TIME ZONE timezone)::date = today HAVING count(*) >= $2),
         (SELECT max((created_at AT TIME ZONE timezone)::date) + $3::int FROM notices WHERE user_id = $1 AND kind = 'blank_ban')) AS day
       FROM (SELECT timezone, (now() AT TIME ZONE timezone)::date AS today FROM profiles WHERE user_id = $1) AS learner) AS next
     WHERE day > today`,
    [userId, MOST, BAN],
  );
  return rows[0]?.day ?? null;
}

/** The lessons, the highest open level, and whether the learner has a level already. */
async function getPlace(userId: string) {
  const [lessons, scores, start] = await Promise.all([findLessons(userId), getScores(userId), getStart(userId)]);
  return { lessons, now: findPlace(lessons, scores, start).open, isFirst: start === null && !scores.length };
}

/** The short test that is still open. */
export async function findOpenCheck(userId: string) {
  const { rows } = await db.query<{ id: string }>("SELECT id FROM quizzes WHERE user_id = $1 AND kind = 'level' AND finished_at IS NULL AND EXISTS (SELECT FROM quiz_questions WHERE quiz_id = quizzes.id)", [userId]);
  return rows[0]?.id;
}

async function getCheck(userId: string, id: string) {
  const { rows } = await db.query<Row & { done: boolean }>(
    `SELECT position AS number, coalesce(passage_id::text, 'page ' || (position - 1) / 5) AS group, chosen, finished_at IS NOT NULL AS done, ${QUESTION}
     FROM quizzes JOIN quiz_questions ON quiz_id = quizzes.id JOIN questions ON questions.id = question_id JOIN parts ON parts.id = part_id
       LEFT JOIN passages ON passages.id = passage_id
     WHERE ${MINE} ORDER BY position`,
    [id, userId],
  );
  const done = rows[0]?.done ?? false;
  const score = scoreCheck(rows.map((row) => ({ part: row.part, isRight: row.choices.some((choice) => choice.correct && choice.label === row.chosen) })));
  return { id, done, found: levelOf(score), rows };
}

/** Starts a short test with questions drawn from the papers, new ones first, or goes on with the open one. */
export async function startCheck(_req: Request, res: Response) {
  const { userId } = res.locals;
  if (!(await findOpenCheck(userId))) {
    const [{ now }, nextTry] = await Promise.all([getPlace(userId), findNextTry(userId)]);
    if (now === 4 || nextTry) {
      res.status(409).json({ error: now === 4 ? "Every level is open already" : "It is too early to try again" });
      return;
    }
    const { rows } = await db.query<{ id: string; part: string; group: string }>(
      `SELECT questions.id, parts.name AS part, coalesce(passage_id::text, 'q' || questions.id) AS group
       FROM tests JOIN profiles USING (certificate_id) JOIN test_questions ON test_id = tests.id JOIN questions ON questions.id = question_id JOIN parts ON parts.id = part_id
       WHERE profiles.user_id = $1 AND state = 'published'
       ORDER BY EXISTS (SELECT FROM quiz_questions JOIN quizzes ON quizzes.id = quiz_id WHERE question_id = questions.id AND user_id = $1 AND quizzes.kind = 'level'), random()`,
      [userId],
    );
    const ids = chooseCheck(rows);
    if (ids.length) {
      // One that lost all its questions can never end.
      await db.query("DELETE FROM quizzes WHERE user_id = $1 AND kind = 'level' AND finished_at IS NULL AND NOT EXISTS (SELECT FROM quiz_questions WHERE quiz_id = quizzes.id)", [userId]);
      // A double click must not start two.
      await db.query(
        `WITH quiz AS (INSERT INTO quizzes (user_id, kind) VALUES ($1, 'level') ON CONFLICT DO NOTHING RETURNING id)
         INSERT INTO quiz_questions (quiz_id, question_id, position) SELECT quiz.id, one.id, one.position FROM quiz, unnest($2::bigint[]) WITH ORDINALITY AS one (id, position)`,
        [userId, ids],
      );
    }
  }
  const id = await findOpenCheck(userId);
  if (id) {
    const { rows, done } = await getCheck(userId, id);
    res.json({ id, done, sets: toSets(rows, done) });
  }
  else res.status(404).json({ error: "There is no test here yet" });
}

/** An answer can change until the end. */
export async function answerCheck(req: Request, res: Response) {
  const { number, label } = req.body ?? {};
  if (!Number.isInteger(number) || number < 1 || number > 100 || typeof label !== "string" || !/^[A-D]$/.test(label)) {
    res.status(400).json({ error: "Choose an answer" });
    return;
  }
  const { rowCount } = await db.query(
    `UPDATE quiz_questions SET chosen = label, is_right = is_correct FROM quizzes, options
     WHERE ${MINE} AND quiz_id = quizzes.id AND finished_at IS NULL AND position = $3 AND options.question_id = quiz_questions.question_id AND label = $4`,
    [idOf(req), res.locals.userId, number, label],
  );
  if (rowCount) res.status(204).end();
  else res.status(409).json({ error: "You cannot change this answer any more" });
}

/** An empty paper is not marked. The first one gives a warning, the second one closes the test for some days, then it starts over. */
async function refuseBlank(userId: string, id: string) {
  const { rows } = await db.query<{ kind: string }>(
    `WITH finished AS (UPDATE quizzes SET finished_at = now() WHERE ${MINE} AND finished_at IS NULL RETURNING user_id)
     INSERT INTO notices (user_id, kind)
     SELECT user_id, CASE WHEN (SELECT kind FROM notices WHERE user_id = $2 ORDER BY id DESC LIMIT 1) = 'blank_warning' THEN 'blank_ban' ELSE 'blank_warning' END FROM finished
     RETURNING kind`,
    [id, userId],
  );
  if (rows[0]) await log(userId, "Handed in an empty level check", rows[0].kind === "blank_ban" ? `Closed for ${BAN} days` : "Warning", "warning");
}

/** Finds the level, or opens the next one. It never takes a level away: a learner who did not pass gets lessons to learn. */
export async function finishCheck(req: Request, res: Response) {
  const { userId } = res.locals;
  const id = String(idOf(req));
  const [{ lessons, now, isFirst }, { found, done: wasDone, rows }] = await Promise.all([getPlace(userId), getCheck(userId, id)]);
  if (!rows.length) {
    res.status(404).json({ error: "This test is not here any more" });
    return;
  }
  if (rows.every((row) => row.chosen === null)) {
    await refuseBlank(userId, id);
    res.json({ blank: true, nextTry: await findNextTry(userId) });
    return;
  }
  const level = wasDone ? now : levelAfter(found, now, isFirst);
  const { rowCount } = await db.query(
    `WITH finished AS (UPDATE quizzes SET finished_at = now() WHERE ${MINE} AND finished_at IS NULL RETURNING user_id)
     UPDATE profiles SET start_level = $3, skipped_test_of = certificate_id FROM finished WHERE profiles.user_id = finished.user_id`,
    [id, userId, level],
  );
  if (rowCount) await log(userId, "Finished a level check", `Level ${level}`);
  const passed = wasDone || isFirst ? null : level > now;
  res.json({ id, done: true, level, passed, lessons: passed === false ? await findHelp(rows, lessons.filter((lesson) => lesson.ready && lesson.state === "new" && lesson.level === now)) : [], sets: toSets(rows, true) });
}

/** Up to three lessons that are still new, one for each part of the exam, the weakest part first. */
async function findHelp(answers: (Row & { chosen: string | null })[], lessons: { id: number; title: string }[]) {
  const { rows } = await db.query<{ id: number; part: string }>(
    "SELECT lesson_id AS id, mode() WITHIN GROUP (ORDER BY parts.name) AS part FROM questions JOIN parts ON parts.id = part_id WHERE lesson_id = ANY ($1) GROUP BY lesson_id",
    [lessons.map((lesson) => lesson.id)],
  );
  const share = (part: string) => {
    const own = answers.filter((row) => row.part === part);
    return own.length ? own.filter((row) => row.choices.some((choice) => choice.correct && choice.label === row.chosen)).length / own.length : 1;
  };
  return [...new Set(rows.map((row) => row.part))]
    .sort((a, b) => share(a) - share(b))
    .slice(0, 3)
    .flatMap((part) => lessons.find((lesson) => rows.some((row) => row.id === lesson.id && row.part === part)) ?? [])
    .map(({ id, title }) => ({ id, title }));
}

/** The sound or picture of a question. The path comes from the database, never from the address. */
export const sendCheckMedia = (kind: "audio" | "image") => async (req: Request, res: Response) => {
  const { rows } = await db.query<{ path: string | null }>(
    `SELECT passages.${kind}_path AS path FROM quizzes JOIN quiz_questions ON quiz_id = quizzes.id JOIN questions ON questions.id = question_id JOIN passages ON passages.id = passage_id
     WHERE ${MINE} AND position = $3`,
    [idOf(req), res.locals.userId, /^\d{1,3}$/.test(String(req.params.number)) ? req.params.number : 0],
  );
  if (rows[0]?.path) res.set("Cache-Control", "private, max-age=3600").sendFile(rows[0].path, { root: storage });
  else res.status(404).json({ error: "This file is not here" });
};
