import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { bestOf, totalOf } from "../tests/best.js";
import { getScores } from "../tests/scores.js";
import { findLessons, findNext, findPlace, getStart, openPractice } from "./lessons.js";
import { bigReview, finishedDays } from "./plan.js";
import { openQuiz } from "./quiz.js";
import { findTopics, FIELDS, topicOfToday } from "./words.js";

const SHORT = 5; // questions for each lesson in a review
const most = { day: { lessons: 3, words: 20 }, week: { lessons: 6, words: 25 }, month: { lessons: 10, words: 40 } }; // the rest waits for the next day

/** What the learner does today. A day starts with old things, a weekend with everything of the week or the month. */
async function makePlan(userId: string) {
  const [lessons, topics, scores, start, { rows }] = await Promise.all([
    findLessons(userId),
    findTopics(userId),
    getScores(userId),
    getStart(userId),
    db.query<{ today: number; reviewed: number[]; bigReviews: number[]; wordDays: number[]; dueWords: number; dueQuestions: number; quizzed: number[] }>(
      `SELECT day.today, ARRAY(SELECT done_on - date '2000-01-01' FROM user_reviews WHERE user_id = $1) AS reviewed,
         ARRAY(SELECT done_on - date '2000-01-01' FROM user_reviews WHERE user_id = $1 AND kind <> 'day') AS "bigReviews",
         ARRAY(SELECT DISTINCT started_on - date '2000-01-01' FROM user_words WHERE user_id = $1) AS "wordDays",
         (SELECT count(*)::int FROM user_words JOIN words ON words.id = word_id JOIN profiles p USING (user_id, certificate_id) WHERE user_id = $1 AND NOT is_hidden AND due_on - date '2000-01-01' <= day.today) AS "dueWords",
         (SELECT count(*)::int FROM missed_questions WHERE user_id = $1 AND due_on - date '2000-01-01' <= day.today) AS "dueQuestions",
         ARRAY(SELECT lesson_id FROM quizzes JOIN profiles USING (user_id) WHERE user_id = $1 AND lesson_id IS NOT NULL AND (finished_at AT TIME ZONE timezone)::date - date '2000-01-01' = day.today) AS quizzed
       FROM (SELECT (now() AT TIME ZONE timezone)::date - date '2000-01-01' AS today FROM profiles WHERE user_id = $1) AS day`,
      [userId],
    ),
  ]);
  const { today, reviewed, bigReviews, wordDays, dueWords, dueQuestions, quizzed } = rows[0];
  const due = lessons.filter((lesson) => lesson.ready && lesson.due);
  const big = bigReview(today);
  const ofPeriod = big ? lessons.filter((lesson) => lesson.ready && lesson.days.some((day) => day >= big.from)) : [];
  const isBig = big !== null && !reviewed.some((day) => day >= big.saturday) && (ofPeriod.length > 0 || wordDays.some((day) => day >= big.from));
  const kind = isBig ? big.kind : "day";
  return {
    lessons, topics, scores, level: findPlace(lessons, scores, start).fits, today, big, kind, reviewed, bigReviews, wordDays, dueWords, dueQuestions, quizzed,
    toReview: [...new Set([...due, ...(isBig ? ofPeriod : [])])].slice(0, most[kind].lessons),
    hasReview: isBig || (!reviewed.includes(today) && (due.length > 0 || dueWords > 0 || dueQuestions > 0)),
  } as const;
}

export async function getToday(_req: Request, res: Response) {
  const { userId } = res.locals;
  const plan = await makePlan(userId);
  const { lessons, topics, scores, level, today, big, reviewed, bigReviews, wordDays, hasReview, quizzed } = plan;
  // On the day of a big review nothing new has to be learned, also after it is done.
  const bigDone = big !== null && reviewed.includes(today) && !reviewed.some((day) => day >= big.saturday && day < today);
  const kind = bigDone ? big.kind : plan.kind;
  const isBig = kind !== "day";
  const learnedToday = lessons.find((lesson) => lesson.learnedOn === today);
  const fresh = learnedToday ?? lessons.find((lesson) => lesson.id === findNext(lessons.map((one) => ({ ...one, due: false })), level));
  const topic = topicOfToday(topics);
  const ready = lessons.filter((lesson) => lesson.ready);
  const best = bestOf(scores);
  const studied = [...new Set([...lessons.flatMap((lesson) => lesson.days), ...wordDays, ...reviewed])];
  res.json({
    review: { kind, waits: hasReview, done: !hasReview && reviewed.includes(today) },
    words: !isBig && topic ? { number: topic.number, topic: topic.topic, total: topic.total, left: topic.total - topic.learned } : null,
    lesson: !isBig && fresh ? { id: fresh.id, title: fresh.title, done: learnedToday !== undefined } : null,
    quiz: learnedToday && !quizzed.includes(learnedToday.id) ? { id: learnedToday.id, title: learnedToday.title } : null, // the quick check that still waits
    progress: {
      best: best && { id: best.id, total: totalOf(best), more: totalOf(best) - totalOf(scores[0]) },
      level,
      lessons: ready.filter((lesson) => lesson.state !== "new").length,
      words: topics.reduce((sum, one) => sum + one.learned, 0),
      today,
      studied,
      done: finishedDays(ready.map((lesson) => lesson.learnedOn), topics.map((one) => one.doneOn), studied, bigReviews),
    },
  });
}

/** A few questions of each lesson, and the words. After a refresh the same ones come back. */
export async function startReview(_req: Request, res: Response) {
  const { userId } = res.locals;
  const { kind, big, toReview, hasReview, dueWords, dueQuestions } = await makePlan(userId);
  if (!hasReview) {
    res.json({ lessons: [], words: [], missed: null });
    return;
  }
  const lessons = [];
  for (const { id, title } of toReview) {
    const questions = await openPractice(userId, id, SHORT);
    if (questions) lessons.push({ id, title, questions });
  }
  const isDue = "due_on - date '2000-01-01' <= (SELECT (now() AT TIME ZONE timezone)::date - date '2000-01-01' FROM profiles WHERE user_id = $1)";
  const { rows: words } = await db.query(
    `SELECT ${FIELDS} FROM user_words JOIN words ON words.id = word_id JOIN profiles USING (user_id, certificate_id)
     WHERE user_id = $1 AND NOT is_hidden AND (${isDue} OR started_on - date '2000-01-01' >= $2::int) ORDER BY ${isDue} DESC, step, due_on, words.position LIMIT $3`,
    [userId, kind === "day" ? null : big!.from, most[kind].words],
  );
  res.json({ lessons, words: kind === "day" && dueWords === 0 ? [] : words, missed: dueQuestions > 0 ? await openQuiz(userId, null) : null });
}

/** Remembers that the review of today is over, so what is left waits for the next day. */
export async function finishReview(_req: Request, res: Response) {
  const { userId } = res.locals;
  const { kind } = await makePlan(userId);
  await db.query("INSERT INTO user_reviews (user_id, done_on, kind) SELECT user_id, (now() AT TIME ZONE timezone)::date, $2 FROM profiles WHERE user_id = $1 ON CONFLICT DO NOTHING", [userId, kind]);
  res.status(204).end();
}
