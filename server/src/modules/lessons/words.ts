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
    `SELECT row_number() OVER (ORDER BY min(position))::int AS number, topic, count(*)::int AS total, count(u.user_id)::int AS learned,
       count(*) FILTER (WHERE step >= 2)::int AS known, coalesce(bool_or(started_on = ${TODAY}), false) AS "isToday",
       CASE WHEN count(u.user_id) = count(*) THEN max(started_on) - date '2000-01-01' END AS "doneOn"
     FROM words JOIN profiles p USING (certificate_id) LEFT JOIN user_words u ON u.word_id = words.id AND u.user_id = p.user_id
     WHERE p.user_id = $1 GROUP BY topic ORDER BY number`,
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
  const topics = await findTopics(res.locals.userId);
  res.json({ topics, today: topicOfToday(topics)?.number ?? null });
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
    `SELECT ${FIELDS}, u.user_id IS NOT NULL AS learned FROM words JOIN profiles p USING (certificate_id) LEFT JOIN user_words u ON u.word_id = words.id AND u.user_id = p.user_id
     WHERE p.user_id = $1 AND topic = $2 ORDER BY position`,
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

/** The first answer of a day counts. A word that is not due only comes back sooner when it was wrong. */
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
      `INSERT INTO user_words (user_id, word_id, step, started_on, due_on) VALUES ($1, $2, $3, $4::date, $4::date + $5::int)
       ON CONFLICT (user_id, word_id) DO UPDATE SET step = excluded.step, due_on = excluded.due_on WHERE user_words.due_on <= $4::date OR excluded.step = 0`,
      [res.locals.userId, wordId, step, word.today, wait],
    );
  }
  res.json({ isRight, correct: word.word });
}
