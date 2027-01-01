import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { storage } from "../../shared/storage.js";
import { bestOf, levelOf, totalOf, type Score } from "../tests/best.js";
import { getScores } from "../tests/scores.js";
import { choosePractice, type Kind } from "./choose.js";
import { isAccepted } from "./grade.js";
import { type Memory, remember, type Try } from "./memory.js";

const GOOD = 0.8;
const READY = "body IS NOT NULL AND EXISTS (SELECT FROM questions WHERE lesson_id = lessons.id AND status = 'reviewed')"; // written, with something to practice

type Lesson = { id: number; level: number; stage: number; group: string; title: string; ready: boolean };
type Known = Lesson & Memory & { days: number[]; learnedOn: number | null }; // days it was practiced on, the first one first, and the day it first went well
type Work = { attemptId: string; lessonId: number; size: number | null };

/** Every lesson of the user's certificate, in order, with how well the user knows it. */
export async function findLessons(userId: string): Promise<Known[]> {
  const { rows } = await db.query<Lesson & { tries: Try[] | null; today: number }>(
    `SELECT lessons.id, level, stage, group_name AS group, title,
       ${READY} AS ready,
       (now() AT TIME ZONE timezone)::date - date '2000-01-01' AS today,
       (SELECT json_agg(json_build_object('day', (submitted_at AT TIME ZONE timezone)::date - date '2000-01-01', 'passed', correct >= $2::numeric * total) ORDER BY submitted_at)
        FROM (SELECT submitted_at, count(*) AS total, count(*) FILTER (WHERE coalesce(is_correct, is_right)) AS correct
              FROM attempts JOIN answers ON attempt_id = attempts.id LEFT JOIN options ON options.id = option_id
              WHERE user_id = $1 AND attempts.lesson_id = lessons.id AND submitted_at IS NOT NULL GROUP BY attempts.id) AS finished) AS tries
     FROM profiles JOIN lessons USING (certificate_id) WHERE user_id = $1 ORDER BY stage, position`,
    [userId, GOOD],
  );
  return rows.map(({ tries, today, ...lesson }) => ({ ...lesson, ...remember(tries ?? [], today), days: (tries ?? []).map((one) => one.day), learnedOn: tries?.find((one) => one.passed)?.day ?? null }));
}

/** What the user is about to forget comes first, then something new of the same level, then of a harder one. */
export function findNext(lessons: (Lesson & Memory)[], level: number) {
  const ready = lessons.filter((lesson) => lesson.ready);
  const fresh = [level, level + 1, level + 2, level + 3].flatMap((one) => ready.find((lesson) => lesson.level === one && lesson.state === "new") ?? []);
  return (ready.find((lesson) => lesson.due) ?? fresh[0])?.id ?? null;
}

/** The level that fits the best of the last exams. Without one it is the first. */
export function findLevel(scores: Score[]) {
  const best = bestOf(scores);
  return best ? levelOf(totalOf(best)) : 1;
}

/** The level that fits, and the highest one that is open. The best full test ever and the short test say where to begin,
 * and the next level opens when every lesson of the last is learned. What was open stays open after a worse test. */
export function findPlace(lessons: Pick<Known, "ready" | "state" | "level">[], scores: Score[], start: number | null) {
  const from = Math.max(start ?? 1, ...scores.map((score) => levelOf(totalOf(score))));
  const open = Math.min(4, ...lessons.filter((lesson) => lesson.ready && lesson.state === "new" && lesson.level >= from).map((lesson) => lesson.level));
  return { fits: scores.length ? findLevel(scores) : open, open };
}

/** Whether every lesson from the learner's own level up is learned. Then only full tests are left. */
export function isAllLearned(lessons: Pick<Known, "ready" | "state" | "level">[], scores: Score[], start: number | null) {
  const own = lessons.filter((lesson) => lesson.ready && lesson.level >= (scores.length ? findLevel(scores) : start ?? 1));
  return own.length > 0 && own.every((lesson) => lesson.state !== "new");
}

/** The level the short test found for this certificate. */
export async function getStart(userId: string) {
  const { rows } = await db.query<{ start: number | null }>("SELECT start_level AS start FROM profiles WHERE user_id = $1 AND skipped_test_of = certificate_id", [userId]);
  return rows[0]?.start ?? null;
}

/** Whether the learner can open this lesson. One they practiced before never closes. */
async function isOpen(userId: string, lessonId: number) {
  const [lessons, scores, start] = await Promise.all([findLessons(userId), getScores(userId), getStart(userId)]);
  const lesson = lessons.find((one) => one.id === lessonId);
  return !lesson || lesson.days.length > 0 || lesson.level <= findPlace(lessons, scores, start).open; // one that is not there gets its own error
}

/** The learner can look at another level than the one that fits, when it is open. */
export async function getLessons(req: Request, res: Response) {
  const { userId } = res.locals;
  const [lessons, scores, start] = await Promise.all([findLessons(userId), getScores(userId), getStart(userId)]);
  const { fits, open } = findPlace(lessons, scores, start);
  const level = /^[1-4]$/.test(String(req.query.level)) ? Math.min(Number(req.query.level), open) : fits;
  res.json({ lessons: lessons.map(({ days, learnedOn, ...lesson }) => lesson), level, open, next: findNext(lessons, level) });
}

export const idOf = (req: Request) => (/^\d{1,9}$/.test(String(req.params.id)) ? Number(req.params.id) : 0);

export async function getLesson(req: Request, res: Response) {
  if (!(await isOpen(res.locals.userId, idOf(req)))) {
    res.status(403).json({ error: "This level is still locked" });
    return;
  }
  const { rows } = await db.query(
    `SELECT id, title, body FROM lessons JOIN profiles USING (certificate_id)
     WHERE id = $1 AND user_id = $2 AND ${READY}`,
    [idOf(req), res.locals.userId],
  );
  if (rows[0]) res.json(rows[0]);
  else res.status(404).json({ error: "This lesson is not ready yet" });
}

export type Row = {
  id: string;
  part: string;
  kind: Kind;
  prompt: string | null;
  accepted: string[];
  explanation: string | null;
  isRight: boolean | null; // empty until there is an answer
  choices: { label: string; content: string | null; correct: boolean }[];
  passageId: string | null;
  text: string | null;
  hasAudio: boolean;
  hasPicture: boolean;
  hasMistake: boolean;
};

/** What a page needs to show and grade a question. */
export const QUESTION = `questions.id, parts.name AS part, questions.kind, prompt, accepted, explanation,
  coalesce((SELECT json_agg(json_build_object('label', label, 'content', content, 'correct', is_correct) ORDER BY label) FROM options WHERE question_id = questions.id), '[]') AS choices,
  passage_id AS "passageId", passages.content AS text, passages.audio_path IS NOT NULL AS "hasAudio", passages.image_path IS NOT NULL AS "hasPicture", has_mistake AS "hasMistake"`;

/** The questions of one practice: those the user has seen least come first. The same ones come back after a refresh. */
async function getQuestions({ attemptId, lessonId, size }: Work, userId: string) {
  const { rows } = await db.query<Row>(
    `SELECT ${QUESTION}, coalesce(options.is_correct, answers.is_right) AS "isRight"
     FROM questions JOIN parts ON parts.id = part_id LEFT JOIN passages ON passages.id = passage_id
       LEFT JOIN answers ON answers.question_id = questions.id AND attempt_id = $1 LEFT JOIN options ON options.id = option_id
     WHERE lesson_id = $2 AND status = 'reviewed'
     ORDER BY (SELECT count(*) FROM answers JOIN attempts ON attempts.id = attempt_id WHERE question_id = questions.id AND user_id = $3 AND attempt_id < $1),
       md5($1 || '-' || questions.id)`,
    [attemptId, lessonId, userId],
  );
  return choosePractice(rows, size ?? undefined);
}

/** Part 1 and 2 are only heard, and the script of a talk would give the answers away. */
const onlyHeard = (row: Row) => row.part === "Part 1" || row.part === "Part 2";

/** A question for the page. The right answer stays on the server. */
export const withoutAnswer = (row: Row) => ({
  id: row.id,
  kind: row.kind,
  prompt: onlyHeard(row) ? null : row.prompt,
  hasMistake: row.hasMistake,
  answered: row.isRight,
  choices: row.choices.map(({ label, content }) => ({ label, content: onlyHeard(row) ? null : content })),
  passage: row.passageId && { id: row.passageId, text: row.hasAudio ? null : row.text, hasAudio: row.hasAudio, hasPicture: row.hasPicture },
});

/** Whether the answer is right, or undefined with an error when it is not an answer to this question. */
export function grade(question: Row | undefined, { label, text }: { label?: unknown; text?: unknown }, res: Response) {
  const isTyped = question !== undefined && question.kind !== "choice";
  const isFine = isTyped ? typeof text === "string" && text.trim() !== "" && text.length <= 300 : question?.choices.some((choice) => choice.label === label);
  if (question && isFine) return isTyped ? isAccepted(text as string, question.accepted) : question.choices.some((choice) => choice.correct && choice.label === label);
  res.status(400).json({ error: isTyped ? "Write an answer" : "Choose an answer" });
}

/** What the page shows after an answer. */
export const explain = (question: Row, isRight: boolean) => ({
  isRight,
  correct: question.kind !== "choice" ? question.accepted[0] : (question.choices.find((choice) => choice.correct)?.label ?? null),
  explanation: question.explanation,
  heard: onlyHeard(question) ? { prompt: question.prompt, choices: question.choices.map((choice) => choice.content) } : null,
  script: question.hasAudio && !onlyHeard(question) ? question.text : null,
});

async function findOpen(userId: string, lessonId: number): Promise<Work | undefined> {
  const { rows } = await db.query<Work>(`SELECT id AS "attemptId", lesson_id AS "lessonId", size FROM attempts WHERE user_id = $1 AND lesson_id = $2 AND submitted_at IS NULL`, [userId, lessonId]);
  return rows[0];
}

async function findWork(req: Request, res: Response) {
  const work = await findOpen(res.locals.userId, idOf(req));
  if (!work) res.status(409).json({ error: "This practice is over. Start again." });
  return work;
}

/** Starts practice of a lesson, or goes on with one that is still open. Right answers stay on the server. Empty when the lesson is not ready. */
export async function openPractice(userId: string, lessonId: number, size: number | null = null) {
  // A double click must not start two.
  await db.query(
    `INSERT INTO attempts (user_id, lesson_id, size) SELECT $1, id, $3 FROM lessons JOIN profiles USING (certificate_id)
     WHERE id = $2 AND user_id = $1 AND ${READY} ON CONFLICT DO NOTHING`,
    [userId, lessonId, size],
  );
  const work = await findOpen(userId, lessonId);
  return work && (await getQuestions(work, userId)).map(withoutAnswer);
}

export async function startPractice(req: Request, res: Response) {
  if (!(await isOpen(res.locals.userId, idOf(req)))) {
    res.status(403).json({ error: "This level is still locked" });
    return;
  }
  const questions = await openPractice(res.locals.userId, idOf(req));
  if (questions) res.json({ questions });
  else res.status(409).json({ error: "This practice is over. Start again." });
}

/** Only the first answer to a question counts. A wrong one is asked again, but that is just to learn. */
export async function answerPractice(req: Request, res: Response) {
  const { questionId, label, text } = req.body ?? {};
  const work = await findWork(req, res);
  if (!work) return;
  const question = (await getQuestions(work, res.locals.userId)).find((one) => one.id === questionId);
  const isRight = grade(question, { label, text }, res);
  if (!question || isRight === undefined) return;
  const isTyped = question.kind !== "choice";
  await db.query(
    isTyped
      ? "INSERT INTO answers (attempt_id, question_id, text_answer, is_right) VALUES ($1, $2, $3, $4) ON CONFLICT (attempt_id, question_id) DO NOTHING"
      : `INSERT INTO answers (attempt_id, question_id, option_id) SELECT $1, question_id, id FROM options WHERE question_id = $2 AND label = $3
         ON CONFLICT (attempt_id, question_id) DO NOTHING`,
    isTyped ? [work.attemptId, questionId, text, isRight] : [work.attemptId, questionId, label],
  );
  res.json(explain(question, isRight));
}

/** The sound or picture of a question. The path comes from the database, never from the address. */
export const sendMedia = (kind: "audio" | "image") => async (req: Request, res: Response) => {
  const { rows } = await db.query<{ path: string | null }>(
    `SELECT passages.${kind}_path AS path FROM passages JOIN questions ON passage_id = passages.id JOIN lessons ON lessons.id = lesson_id JOIN profiles USING (certificate_id)
     WHERE passages.id = $1 AND lessons.id = $2 AND user_id = $3 AND status = 'reviewed' LIMIT 1`,
    [/^\d{1,18}$/.test(String(req.params.passageId)) ? req.params.passageId : 0, idOf(req), res.locals.userId],
  );
  if (rows[0]?.path) res.set("Cache-Control", "private, max-age=3600").sendFile(rows[0].path, { root: storage });
  else res.status(404).json({ error: "This file is not here" });
};

export async function finishPractice(req: Request, res: Response) {
  const work = await findWork(req, res);
  if (!work) return;
  const questions = await getQuestions(work, res.locals.userId);
  if (questions.some((question) => question.isRight === null)) {
    res.status(400).json({ error: "Answer every question first" });
    return;
  }
  await db.query("UPDATE attempts SET submitted_at = now() WHERE id = $1 AND submitted_at IS NULL", [work.attemptId]);
  const right = questions.filter((question) => question.isRight).length;
  const { userId } = res.locals;
  const [lessons, scores, start] = await Promise.all([findLessons(userId), getScores(userId), getStart(userId)]);
  const lesson = lessons.find((one) => one.id === work.lessonId);
  res.json({ right, total: questions.length, passed: right >= GOOD * questions.length, state: lesson?.state, next: findNext(lessons, Math.min(lesson?.level ?? 1, findPlace(lessons, scores, start).open)) });
}
