import type { Request, Response } from "express";
import { db } from "../../database/pool.js";

export const isLanguage = (value: unknown) => value === "vi" || value === "en";

export async function saveLanguage(req: Request, res: Response) {
  const language = req.body?.language;
  if (!isLanguage(language)) {
    res.status(400).json({ error: "Choose Vietnamese or English" });
    return;
  }
  await db.query("UPDATE profiles SET language = $2 WHERE user_id = $1", [res.locals.userId, language]);
  res.status(204).end();
}
