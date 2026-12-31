import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { isAccepted } from "./grade.js";
import { afterReview } from "./memory.js";

const NEW_A_DAY = 12; // one topic
const REVIEW_AT_ONCE = 40; // shortcut: after a long break the oldest come first, the rest wait for the next round

const TODAY = "(SELECT (now() AT TIME ZONE timezone)::date FROM profiles WHERE user_id = $1)";
const FIELDS = "words.id, topic, word, kind, sound, meaning, example, translation";

/** The words to review today and the new words of today. ?more=1 gives new words beyond the daily ones. */
export async function getWords(req: Request, res: Response) {
  const { userId } = res.locals;
  const { rows: [count] } = await db.query<{ total: number; learned: number; known: number; startedToday: number }>(
    `SELECT count(*)::int AS total, count(u.user_id)::int AS learned, count(*) FILTER (WHERE step >= 2)::int AS known,
       count(*) FILTER (WHERE started_on = ${TODAY})::int AS "startedToday"
     FROM words JOIN profiles p USING (certificate_id) LEFT JOIN user_words u ON u.word_id = words.id AND u.user_id = p.user_id WHERE p.user_id = $1`,
    [userId],
  );
  const { rows: due } = await db.query(
    `SELECT ${FIELDS} FROM user_words JOIN words ON words.id = word_id JOIN profiles USING (user_id, certificate_id)
     WHERE user_id = $1 AND due_on <= ${TODAY} ORDER BY due_on, words.position LIMIT ${REVIEW_AT_ONCE}`,
    [userId],
  );
  const { rows: fresh } = await db.query(
    `SELECT ${FIELDS} FROM words JOIN profiles USING (certificate_id)
     WHERE user_id = $1 AND NOT EXISTS (SELECT FROM user_words WHERE user_id = $1 AND word_id = words.id) ORDER BY words.position LIMIT $2`,
    [userId, req.query.more ? NEW_A_DAY : Math.max(0, NEW_A_DAY - count.startedToday)],
  );
  res.json({ total: count.total, learned: count.learned, known: count.known, due, fresh });
}

/** Only the first answer of a day counts. The same word can be typed again until it is right. */
export async function answerWord(req: Request, res: Response) {
  const { wordId, text } = req.body ?? {};
  if (!Number.isInteger(wordId) || wordId < 1 || wordId > 2 ** 31 - 1 || typeof text !== "string" || text.length > 300) {
    res.status(400).json({ error: "Type the word" });
    return;
  }
  const { rows: [word] } = await db.query<{ word: string; today: string; step: number | null; isDue: boolean }>(
    `SELECT word, ${TODAY}::text AS today, step, coalesce(due_on <= ${TODAY}, true) AS "isDue"
     FROM words JOIN profiles p USING (certificate_id) LEFT JOIN user_words u ON u.word_id = words.id AND u.user_id = p.user_id
     WHERE p.user_id = $1 AND words.id = $2`,
    [res.locals.userId, wordId],
  );
  if (!word) {
    res.status(404).json({ error: "We do not know this word" });
    return;
  }
  const isRight = isAccepted(text, [word.word]);
  if (word.isDue) {
    const { step, wait } = afterReview(word.step ?? 0, isRight);
    // The WHERE keeps a second click on the same day from counting twice.
    await db.query(
      `INSERT INTO user_words (user_id, word_id, step, started_on, due_on) VALUES ($1, $2, $3, $4::date, $4::date + $5::int)
       ON CONFLICT (user_id, word_id) DO UPDATE SET step = excluded.step, due_on = excluded.due_on WHERE user_words.due_on <= $4::date`,
      [res.locals.userId, wordId, step, word.today, wait],
    );
  }
  res.json({ isRight, correct: word.word });
}
