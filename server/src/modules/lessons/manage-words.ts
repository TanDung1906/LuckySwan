import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";

/** Every word, also the hidden ones, for the admin page. */
export async function getAllWords(_req: Request, res: Response) {
  const { rows } = await db.query(`SELECT id, topic, word, kind, meaning, example, is_hidden AS "isHidden" FROM words ORDER BY position`);
  res.json(rows);
}

/** Learners do not see a hidden word. What they learned of it stays, and comes back with the word. */
export const setWordHidden = (isHidden: boolean) => async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const { rows } = await db.query<{ word: string }>("UPDATE words SET is_hidden = $2 WHERE id = $1 RETURNING word", [/^\d{1,9}$/.test(id) ? id : 0, isHidden]);
  if (!rows[0]) return void res.status(404).json({ error: "This word is not here any more." });
  await log(res.locals.userId, isHidden ? "Hid a word" : "Showed a word", rows[0].word);
  res.status(204).end();
};
