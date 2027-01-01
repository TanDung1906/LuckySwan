import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { isAccepted } from "./grade.js";
import { storage } from "../../shared/storage.js";
import { afterReview } from "./memory.js";
import { isAccent, soundPath } from "./voices.js";

const TODAY = "(SELECT (now() AT TIME ZONE timezone)::date FROM profiles WHERE user_id = $1)";
export const FIELDS = "words.id, topic, word, kind, sound, meaning, example, translation";

export type Topic = { number: number; topic: string; total: number; learned: number; known: number; isToday: boolean; doneOn: number | null };

/** The topics in the order they are learned, and how far the user is with each. */
export async function findTopics(userId: string): Promise<Topic[]> {
  const { rows } = await db.query<Topic>(
    `SELECT row_number() OVER (ORDER BY min(position))::int AS number, topic, count(*)::int AS total, count(learned_on)::int AS learned,
       count(*) FILTER (WHERE is_known)::int AS known, coalesce(bool_or(started_on = ${TODAY}), false) AS "isToday",
       CASE WHEN count(learned_on) = count(*) THEN max(learned_on) - date '2000-01-01' END AS "doneOn"
     FROM words JOIN profiles p USING (certificate_id) LEFT JOIN user_words u ON u.word_id = words.id AND u.user_id = p.user_id
     WHERE p.user_id = $1 AND NOT is_hidden GROUP BY topic ORDER BY number`,
    [userId],
  );
  return rows;
}

/** One topic a day: the one that was started today, or else the next that is not finished. */
export function topicOfToday(topics: Topic[]) {
  const started = topics.filter((topic) => topic.isToday);
  const isOpen = (topic: Topic) => topic.learned < topic.total;
  return started.find(isOpen) ?? started.at(-1) ?? topics.find(isOpen);
}

export async function getWords(_req: Request, res: Response) {
  const { userId } = res.locals;
  const [topics, { rows }] = await Promise.all([
    findTopics(userId),
    // After the review of today, the rest waits for the next day.
    db.query<{ due: number }>(
      `SELECT count(*)::int AS due FROM user_words JOIN words ON words.id = word_id JOIN profiles p USING (user_id, certificate_id)
       WHERE user_id = $1 AND NOT is_hidden AND due_on <= ${TODAY} AND NOT EXISTS (SELECT FROM user_reviews r WHERE r.user_id = $1 AND r.done_on = ${TODAY})`,
      [userId],
    ),
  ]);
  res.json({ topics, today: topicOfToday(topics)?.number ?? null, due: rows[0].due });
}

/** Looks a word up by its English or its meaning. Words that begin with the text come first, then the learned ones. */
export async function findWords(req: Request, res: Response) {
  const text = typeof req.query.text === "string" ? req.query.text.trim().toLowerCase().slice(0, 100) : "";
  if (!text) {
    res.json({ words: [] });
    return;
  }
  const topics = await findTopics(res.locals.userId);
  const { rows } = await db.query<{ topic: string }>(
    `SELECT ${FIELDS}, CASE WHEN is_known THEN 'known' WHEN learned_on IS NOT NULL THEN 'once' ELSE 'new' END AS state
     FROM words JOIN profiles p USING (certificate_id) LEFT JOIN user_words u ON u.word_id = words.id AND u.user_id = p.user_id
     WHERE p.user_id = $1 AND NOT is_hidden AND (strpos(lower(word), $2) > 0 OR strpos(lower(meaning), $2) > 0)
     ORDER BY starts_with(lower(word), $2) DESC, learned_on IS NULL, position LIMIT 20`,
    [res.locals.userId, text],
  );
  res.json({ words: rows.map((word) => ({ ...word, number: topics.find((one) => one.topic === word.topic)?.number })) });
}

/** All words of one topic, for the cards. */
export async function getTopic(req: Request, res: Response) {
  const topics = await findTopics(res.locals.userId);
  const topic = topics.find((one) => String(one.number) === req.params.number);
  if (!topic) {
    res.status(404).json({ error: "We do not have this topic" });
    return;
  }
  const { rows: words } = await db.query(
    `SELECT ${FIELDS}, learned_on IS NOT NULL AS learned FROM words JOIN profiles p USING (certificate_id) LEFT JOIN user_words u ON u.word_id = words.id AND u.user_id = p.user_id
     WHERE p.user_id = $1 AND topic = $2 AND NOT is_hidden ORDER BY position`,
    [res.locals.userId, topic.topic],
  );
  res.json({ ...topic, words });
}

export async function saveAccent(req: Request, res: Response) {
  const accent = req.body?.accent;
  if (!isAccent(accent)) {
    res.status(400).json({ error: "Choose American or British" });
    return;
  }
  await db.query("UPDATE profiles SET accent = $2 WHERE user_id = $1", [res.locals.userId, accent]);
  res.status(204).end();
}

/** The recorded sound of a word or its example. Not every one is recorded yet. */
export function sendSound(req: Request, res: Response) {
  const { id, part, accent } = req.params;
  if (!/^\d{1,9}$/.test(String(id)) || (part !== "word" && part !== "example") || !isAccent(accent)) {
    res.status(404).json({ error: "We do not have this sound" });
    return;
  }
  res.set("Cache-Control", "private, max-age=86400").sendFile(soundPath(String(id), part, accent), { root: storage }, (error) => {
    if (error && !res.headersSent) res.set("Cache-Control", "no-store").status(404).json({ error: "We do not have this sound" });
  });
}

/** The first answer of a day counts. A word that is not due only comes back sooner when it was wrong. It is learned once it was right, also on a second try. */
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
  if (word.isDue || !isRight) {
    const { step, wait } = afterReview(word.step ?? 0, isRight);
    // The WHERE keeps a second click on the same day from counting twice.
    await db.query(
      `INSERT INTO user_words (user_id, word_id, step, started_on, due_on, is_known) VALUES ($1, $2, $3, $4::date, $4::date + $5::int, $3 >= 2)
       ON CONFLICT (user_id, word_id) DO UPDATE SET step = excluded.step, due_on = excluded.due_on, is_known = user_words.is_known OR excluded.is_known WHERE user_words.due_on <= $4::date OR excluded.step = 0`,
      [res.locals.userId, wordId, step, word.today, wait],
    );
  }
  if (isRight) await db.query("UPDATE user_words SET learned_on = $3 WHERE user_id = $1 AND word_id = $2 AND learned_on IS NULL", [res.locals.userId, wordId, word.today]);
  res.json({ isRight, correct: word.word });
}
