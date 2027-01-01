import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";

const clean = (value: unknown) => (typeof value === "string" ? value.replaceAll("\0", "").trim() : "");

/** Sends a notice to every active learner, or only to the chosen ones. Someone who cannot sign in gets nothing. */
export async function sendAnnouncement(req: Request, res: Response) {
  const [title, text] = [clean(req.body?.title), clean(req.body?.text)];
  const to = req.body?.to;
  const isForAll = to === "all";
  const isList = Array.isArray(to) && to.length > 0 && to.length <= 1000 && to.every((id) => typeof id === "string" && /^\d{1,18}$/.test(id));
  if (!title || title.length > 100) return void res.status(400).json({ error: "Write a title of up to 100 letters." });
  if (!text || text.length > 1000) return void res.status(400).json({ error: "Write a message of up to 1000 letters." });
  if (!isForAll && !isList) return void res.status(400).json({ error: "Choose who gets it." });

  // One statement, so nobody is left out halfway.
  const { rows } = await db.query<{ sent: number }>(
    `WITH people AS (
       SELECT id FROM users WHERE role = 'user' AND blocked_at IS NULL AND email_verified_at IS NOT NULL AND ($3 OR id = ANY($4::bigint[]))
     ), new AS (
       INSERT INTO announcements (title, text, is_for_all, created_by) SELECT $1, $2, $3, $5 WHERE EXISTS (SELECT FROM people) RETURNING id
     ), added AS (
       INSERT INTO notices (user_id, kind, announcement_id) SELECT people.id, 'message', new.id FROM people, new RETURNING id
     ) SELECT count(*)::int AS sent FROM added`,
    [title, text, isForAll, isForAll ? [] : to, res.locals.userId],
  );
  const { sent } = rows[0];
  if (!sent) return void res.status(409).json({ error: "No active learner can get this." });
  await log(res.locals.userId, "Sent a notice", `${title}, to ${sent}`);
  res.status(201).json({ sent });
}

export async function getAnnouncements(_req: Request, res: Response) {
  const { rows } = await db.query(
    `SELECT a.id, title, text, is_for_all AS "isForAll", a.created_at AS "createdAt", count(notices.id)::int AS sent, count(read_at)::int AS read,
       (array_agg(display_name ORDER BY display_name))[1:5] AS names
     FROM announcements a LEFT JOIN notices ON announcement_id = a.id LEFT JOIN profiles USING (user_id)
     GROUP BY a.id ORDER BY a.id DESC LIMIT 50`, // shortcut: the newest 50, add pages when there are more
  );
  res.json(rows);
}

/** Takes it out of every bell too. */
export async function removeAnnouncement(req: Request, res: Response) {
  const id = String(req.params.id);
  const { rows } = await db.query<{ title: string }>("DELETE FROM announcements WHERE id = $1 RETURNING title", [/^\d{1,18}$/.test(id) ? id : 0]);
  if (!rows[0]) return void res.status(404).json({ error: "This notice is not here any more." });
  await log(res.locals.userId, "Removed a notice", rows[0].title, "warning");
  res.status(204).end();
}
