import type { Request, Response } from "express";
import { db } from "../../database/pool.js";

export const BAN = 3; // days the level test stays closed after a second empty paper

/** The last notices of this learner. `until` is the day the level test opens again. */
export async function getNotices(_req: Request, res: Response) {
  const { rows } = await db.query(
    `SELECT notices.id, kind, to_char(notices.created_at AT TIME ZONE timezone, 'YYYY-MM-DD') AS day, read_at IS NULL AS "isNew", title, text,
       CASE WHEN kind = 'blank_ban' THEN to_char((notices.created_at AT TIME ZONE timezone)::date + $2::int, 'YYYY-MM-DD') END AS until
     FROM notices JOIN profiles USING (user_id) LEFT JOIN announcements ON announcements.id = announcement_id WHERE user_id = $1 ORDER BY notices.id DESC LIMIT 20`,
    [res.locals.userId, BAN],
  );
  res.json({ notices: rows });
}

export async function readNotices(_req: Request, res: Response) {
  await db.query("UPDATE notices SET read_at = now() WHERE user_id = $1 AND read_at IS NULL", [res.locals.userId]);
  res.status(204).end();
}
