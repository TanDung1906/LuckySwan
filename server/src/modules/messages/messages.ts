import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { readTokenHash } from "../../shared/current-user.js";
import { log } from "../../shared/log.js";
import { parseEmail } from "../auth/parse-email.js";

/** Everyone can write to us. For someone who is signed in, the email of the account is used. */
export async function sendMessage(req: Request, res: Response) {
  const { rows: users } = await db.query<{ id: string; email: string }>(
    `SELECT users.id, email FROM sessions JOIN users ON users.id = user_id
     WHERE token_hash = $1 AND expires_at > now() AND blocked_at IS NULL`,
    [readTokenHash(req) ?? ""],
  );
  const user = users[0];
  const email = user?.email ?? parseEmail(req.body?.email);
  const text = typeof req.body?.text === "string" ? req.body.text.replaceAll("\0", "").trim() : "";
  if (!email) return void res.status(400).json({ field: "email" });
  if (text.length < 10 || text.length > 2000) return void res.status(400).json({ field: "text" });

  // shortcut: visitors share one limit of 100 a day, so nobody can fill the database. Count per address (IP) when the site is public.
  const { rowCount } = await db.query(
    `INSERT INTO messages (user_id, email, text) SELECT $1, $2, $3
     WHERE (SELECT count(*) FROM messages WHERE email = $2 AND created_at > now() - interval '1 day') < 5
       AND ($1::bigint IS NOT NULL OR (SELECT count(*) FROM messages WHERE user_id IS NULL AND created_at > now() - interval '1 day') < 100)`,
    [user?.id ?? null, email, text],
  );
  if (!rowCount) return void res.status(429).json({ error: "We got many messages today. Please write again tomorrow." });
  res.status(204).end();
}

/** The ones that wait for an answer first, then the newest. */
export async function getMessages(_req: Request, res: Response) {
  const { rows } = await db.query(
    `SELECT messages.id, messages.created_at AS "createdAt", email, text, done_at IS NOT NULL AS done, display_name AS name
     FROM messages LEFT JOIN profiles ON profiles.user_id = messages.user_id
     ORDER BY done_at IS NOT NULL, messages.id DESC LIMIT 200`, // shortcut: 200 at a time, add pages when there are more
  );
  res.json(rows);
}

const changes: Record<string, { sql: string; action: string }> = {
  done: { sql: "UPDATE messages SET done_at = now() WHERE id = $1 RETURNING email", action: "Finished a message" },
  reopen: { sql: "UPDATE messages SET done_at = NULL WHERE id = $1 RETURNING email", action: "Opened a message again" },
  remove: { sql: "DELETE FROM messages WHERE id = $1 RETURNING email", action: "Removed a message" },
};

export async function changeMessage(req: Request, res: Response) {
  const id = String(req.params.id);
  const name = String(req.params.change);
  const change = Object.hasOwn(changes, name) ? changes[name] : undefined;
  const { rows } = change ? await db.query<{ email: string }>(change.sql, [/^\d{1,18}$/.test(id) ? id : 0]) : { rows: [] };
  if (!change || !rows[0]) return void res.status(404).json({ error: "This message is not here any more." });
  await log(res.locals.userId, change.action, rows[0].email, name === "remove" ? "warning" : "info");
  res.status(204).end();
}
