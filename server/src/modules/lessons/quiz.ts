import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { storage } from "../../shared/storage.js";
import { type Candidate, chooseQuiz, chooseReview, type Item } from "./choose-quiz.js";
import { explain, findLessons, grade, idOf, QUESTION, type Row, withoutAnswer } from "./lessons.js";
import { afterReview } from "./memory.js";
import { FIELDS, findTopics } from "./words.js";

const KNOWN = 2; // right on two different days, then a missed question does not come back
const TODAY = "(now() AT TIME ZONE timezone)::date";

/** SQL: 0 for a question this user never saw, 1 when it was wrong last time, 2 when it was right. */
const RANK = `coalesce(
  (SELECT CASE WHEN coalesce(is_correct, is_right) THEN 2 ELSE 1 END FROM answers JOIN attempts ON attempts.id = attempt_id LEFT JOIN options ON options.id = option_id
   WHERE answers.question_id = questions.id AND attempts.user_id = $1 ORDER BY answers.id DESC LIMIT 1),
  (SELECT 2 FROM quiz_questions JOIN quizzes ON quizzes.id = quiz_id WHERE quiz_questions.question_id = questions.id AND quizzes.user_id = $1 LIMIT 1), 0)`;

/** Questions for a check after this lesson, or the missed ones that are due when there is no lesson.
 * What the learner never saw comes first, then what went wrong last time. */
async function findQuestions(userId: string, lessonId: number | null) {
  const { rows } = await db.query<Candidate>(
    `SELECT questions.id, passage_id AS "passageId", CASE WHEN due_on <= ${TODAY} THEN 'due' WHEN lesson_id = $2 THEN 'own' ELSE 'old' END AS from
     FROM questions JOIN lessons ON lessons.id = lesson_id JOIN profiles USING (certificate_id)
       LEFT JOIN missed_questions ON missed_questions.user_id = profiles.user_id AND question_id = questions.id
     WHERE profiles.user_id = $1 AND status = 'reviewed'
       AND (due_on <= ${TODAY} OR lesson_id = $2 OR ($2::int IS NOT NULL AND lesson_id IN (SELECT lesson_id FROM attempts WHERE user_id = $1 AND submitted_at IS NOT NULL)))
     ORDER BY ${RANK}, random()`,
    [userId, lessonId],
  );
  return chooseQuiz(rows);
}

type Kind = "lesson" | "missed" | "chosen";

async function findOpen(userId: string, kind: Kind, lessonId: number | null) {
  const { rows } = await db.query<{ id: string }>("SELECT id FROM quizzes WHERE user_id = $1 AND kind = $2 AND lesson_id IS NOT DISTINCT FROM $3 AND finished_at IS NULL", [userId, kind, lessonId]);
  return rows[0]?.id;
}

/** A double click must not start two. */
const insertQuiz = (userId: string, kind: Kind, lessonId: number | null, ids: string[]) => db.query(
  `WITH quiz AS (INSERT INTO quizzes (user_id, kind, lesson_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING id)
   INSERT INTO quiz_questions (quiz_id, question_id, position) SELECT quiz.id, one.id, one.position FROM quiz, unnest($4::bigint[]) WITH ORDINALITY AS one (id, position)`,
  [userId, kind, lessonId, ids],
);

const readQuiz = async (userId: string, id: string) => ({ id, questions: (await getQuestions(userId, id)).map(withoutAnswer) });

type QuizRow = Row & { lessonId: number; title: string };

/** The questions of an open check of this user. An admin can hide one while it is open. */
async function getQuestions(userId: string, quizId: string | number) {
  const { rows } = await db.query<QuizRow>(
    `SELECT ${QUESTION}, quiz_questions.is_right AS "isRight", lessons.id AS "lessonId", lessons.title
     FROM quizzes JOIN quiz_questions ON quiz_id = quizzes.id JOIN questions ON questions.id = quiz_questions.question_id JOIN lessons ON lessons.id = questions.lesson_id
       JOIN parts ON parts.id = part_id LEFT JOIN passages ON passages.id = passage_id
     WHERE quizzes.id = $1 AND user_id = $2 AND finished_at IS NULL AND status = 'reviewed' ORDER BY quiz_questions.position`,
    [quizId, userId],
  );
  return rows;
}

/** Starts a check, or goes on with the open one. Null when there is nothing to ask. */
export async function openQuiz(userId: string, lessonId: number | null) {
  const kind = lessonId === null ? "missed" : "lesson";
  if (!(await findOpen(userId, kind, lessonId))) {
    const ids = await findQuestions(userId, lessonId);
    if (ids.length) await insertQuiz(userId, kind, lessonId, ids);
  }
  const id = await findOpen(userId, kind, lessonId);
  return id ? readQuiz(userId, id) : null;
}

/** The lessons and topics of words the learner can review: only what was learned, and which of it is weak. */
async function findLearned(userId: string) {
  const [lessons, topics, { rows }] = await Promise.all([
    findLessons(userId),
    findTopics(userId),
    db.query<{ id: number; count: number; missed: boolean }>(
      `SELECT lesson_id AS id, count(*)::int AS count, coalesce(bool_or(due_on IS NOT NULL), false) AS missed
       FROM questions LEFT JOIN missed_questions ON question_id = questions.id AND user_id = $1 WHERE lesson_id IS NOT NULL AND status = 'reviewed' GROUP BY lesson_id`,
      [userId],
    ),
  ]);
  const questions = new Map(rows.map((row) => [row.id, row]));
  return {
    lessons: lessons.filter((lesson) => lesson.ready && lesson.days.length > 0).map(({ id, title, state }) => ({ id, title, isWeak: state !== "known" || questions.get(id)!.missed, count: questions.get(id)!.count })),
    topics: topics.filter((topic) => topic.learned > 0).map(({ number, topic, learned, known }) => ({ number, topic, isWeak: known < learned, count: learned })),
  };
}

export async function getLearned(_req: Request, res: Response) {
  res.json(await findLearned(res.locals.userId));
}

/** Starts a review of the parts the learner chose. The last one that was not finished makes place for it. */
export async function startReviewOf(req: Request, res: Response) {
  const { userId } = res.locals;
  const { lessons, topics, size } = req.body ?? {};
  const isList = (list: unknown): list is number[] => Array.isArray(list) && list.length <= 500 && list.every(Number.isInteger);
  if (!isList(lessons) || !isList(topics) || ![10, 20, 30].includes(size)) {
    res.status(400).json({ error: "Choose what to review" });
    return;
  }
  const learned = await findLearned(userId);
  const [{ rows: questions }, { rows: words }] = await Promise.all([
    db.query<Item>(
      `SELECT 'lesson ' || lesson_id AS from, questions.id, passage_id AS "passageId" FROM questions WHERE lesson_id = ANY($2::int[]) AND status = 'reviewed' ORDER BY ${RANK}, random()`,
      [userId, learned.lessons.filter((one) => lessons.includes(one.id)).map((one) => one.id)],
    ),
    db.query<Item & Record<string, unknown>>(
      `SELECT 'words ' || topic AS from, NULL AS "passageId", ${FIELDS} FROM user_words JOIN words ON words.id = word_id JOIN profiles USING (user_id, certificate_id)
       WHERE user_id = $1 AND topic = ANY($2::text[]) AND NOT is_hidden AND learned_on IS NOT NULL ORDER BY is_known, step, random()`,
      [userId, learned.topics.filter((one) => topics.includes(one.number)).map((one) => one.topic)],
    ),
  ]);
  const chosen = chooseReview<Item>([...questions, ...words], size);
  if (!chosen.length) {
    res.status(400).json({ error: "Choose what to review" });
    return;
  }
  const isWord = (item: Item) => item.from.startsWith("words ");
  const ids = chosen.filter((item) => !isWord(item)).map((item) => item.id);
  await db.query("DELETE FROM quizzes WHERE user_id = $1 AND kind = 'chosen' AND finished_at IS NULL", [userId]);
  if (ids.length) await insertQuiz(userId, "chosen", null, ids);
  const id = await findOpen(userId, "chosen", null);
  res.json({ quiz: id ? await readQuiz(userId, id) : null, words: chosen.filter(isWord).map(({ from, passageId, ...word }) => word) });
}

/** The check of a lesson comes once a day, after its practice. */
export async function startQuiz(req: Request, res: Response) {
  const { userId } = res.locals;
  const { rows: [lesson] } = await db.query<{ practiced: boolean; checked: boolean }>(
    `SELECT EXISTS (SELECT FROM attempts WHERE user_id = $1 AND lesson_id = $2 AND submitted_at IS NOT NULL) AS practiced,
       EXISTS (SELECT FROM quizzes WHERE user_id = $1 AND lesson_id = $2 AND (finished_at AT TIME ZONE timezone)::date = ${TODAY}) AS checked
     FROM profiles WHERE user_id = $1`,
    [userId, idOf(req)],
  );
  if (lesson.practiced) res.json({ quiz: lesson.checked ? null : await openQuiz(userId, idOf(req)) });
  else res.status(409).json({ error: "Practice this lesson first" });
}

/** Only the first answer counts. A wrong one comes back on another day. */
export async function answerQuiz(req: Request, res: Response) {
  const { userId } = res.locals;
  const { questionId, label, text } = req.body ?? {};
  const questions = await getQuestions(userId, idOf(req));
  if (!questions.length) {
    res.status(409).json({ error: "This check is over" });
    return;
  }
  const question = questions.find((one) => one.id === questionId);
  const isRight = grade(question, { label, text }, res);
  if (!question || isRight === undefined) return;
  const { rows: [missed] } = await db.query<{ step: number; isDue: boolean }>(
    `SELECT step, coalesce(due_on <= ${TODAY}, false) AS "isDue" FROM missed_questions JOIN profiles USING (user_id) WHERE user_id = $1 AND question_id = $2`,
    [userId, question.id],
  );
  const { step, wait } = afterReview(missed?.step ?? 0, isRight);
  await db.query(
    `WITH first AS (UPDATE quiz_questions SET is_right = $3 WHERE quiz_id = $1 AND question_id = $2 AND is_right IS NULL RETURNING question_id)
     INSERT INTO missed_questions (user_id, question_id, step, due_on)
     SELECT user_id, question_id, $5::int, CASE WHEN $5::int < ${KNOWN} THEN ${TODAY} + $6::int END FROM first, profiles WHERE user_id = $4 AND $7::boolean
     ON CONFLICT (user_id, question_id) DO UPDATE SET step = excluded.step, due_on = excluded.due_on`,
    [idOf(req), question.id, isRight, userId, step, wait, !isRight || missed?.isDue === true], // right before it is due changes nothing
  );
  res.json(explain(question, isRight));
}

/** Counts right answers and names the lessons to look at again. It never says TOEIC points and takes no flower away. */
export async function finishQuiz(req: Request, res: Response) {
  const questions = await getQuestions(res.locals.userId, idOf(req));
  if (!questions.length) {
    res.status(409).json({ error: "This check is over" });
    return;
  }
  if (questions.some((question) => question.isRight === null)) {
    res.status(400).json({ error: "Answer every question first" });
    return;
  }
  await db.query("UPDATE quizzes SET finished_at = now() WHERE id = $1 AND finished_at IS NULL", [idOf(req)]);
  const wrong = questions.filter((question) => !question.isRight);
  res.json({
    right: questions.length - wrong.length,
    total: questions.length,
    again: [...new Map(wrong.map(({ lessonId, title }) => [lessonId, { id: lessonId, title }])).values()],
  });
}

/** The sound or picture of a question. The path comes from the database, never from the address. */
export const sendQuizMedia = (kind: "audio" | "image") => async (req: Request, res: Response) => {
  const { rows } = await db.query<{ path: string | null }>(
    `SELECT passages.${kind}_path AS path FROM quizzes JOIN quiz_questions ON quiz_id = quizzes.id JOIN questions ON questions.id = question_id JOIN passages ON passages.id = passage_id
     WHERE quizzes.id = $1 AND user_id = $2 AND passages.id = $3 AND status = 'reviewed' LIMIT 1`,
    [idOf(req), res.locals.userId, /^\d{1,18}$/.test(String(req.params.passageId)) ? req.params.passageId : 0],
  );
  if (rows[0]?.path) res.set("Cache-Control", "private, max-age=3600").sendFile(rows[0].path, { root: storage });
  else res.status(404).json({ error: "This file is not here" });
};
