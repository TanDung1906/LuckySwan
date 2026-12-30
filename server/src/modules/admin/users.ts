import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";

export async function getUsers(req: Request, res: Response) {
  const search = String(req.query.search ?? "").replaceAll("\0", "").slice(0, 100);
  const { rows } = await db.query(
    `SELECT users.id, email, display_name AS name, role, users.created_at AS "createdAt", email_verified_at IS NOT NULL AS confirmed,
       blocked_at IS NOT NULL AS blocked, certificates.name AS certificate, users.id = $2 AS me,
       (SELECT max(at) FROM logs WHERE user_id = users.id) AS "lastSeen",
       (SELECT count(*)::int FROM sessions WHERE user_id = users.id AND expires_at > now()) AS devices
     FROM users JOIN profiles ON profiles.user_id = users.id LEFT JOIN certificates ON certificates.id = certificate_id
     WHERE strpos(email, lower($1)) > 0 OR strpos(lower(display_name), lower($1)) > 0
     ORDER BY users.id DESC LIMIT 200`, // shortcut: the newest 200, add pages when there are more users
    [search, res.locals.userId],
  );
  res.json(rows);
}

const changes: Record<string, { sql: string; action: string }> = {
  "make-admin": { sql: "UPDATE users SET role = 'admin' WHERE id = $1 AND blocked_at IS NULL", action: "Made an admin" },
  "remove-admin": { sql: "UPDATE users SET role = 'user' WHERE id = $1", action: "Removed an admin" },
  block: {
    sql: "WITH old AS (DELETE FROM sessions WHERE user_id = $1) UPDATE users SET blocked_at = now(), role = 'user' WHERE id = $1",
    action: "Blocked a user",
  },
  unblock: { sql: "UPDATE users SET blocked_at = NULL WHERE id = $1", action: "Unblocked a user" },
  "sign-out": { sql: "DELETE FROM sessions WHERE user_id = $1", action: "Signed out a user" },
};

export async function changeUser(req: Request, res: Response) {
  const id = String(req.params.id);
  const change = Object.hasOwn(changes, String(req.params.change)) ? changes[String(req.params.change)] : undefined;
  const { rows } = await db.query<{ email: string }>("SELECT email FROM users WHERE id = $1", [/^\d{1,18}$/.test(id) ? id : 0]);
  if (!change || !rows[0]) {
    res.status(404).json({ error: "This user is not here any more." });
    return;
  }
  // So there is always one admin left who can sign in.
  if (id === res.locals.userId) {
    res.status(409).json({ error: "You cannot change your own account here." });
    return;
  }
  await db.query(change.sql, [id]);
  await log(res.locals.userId, change.action, rows[0].email, "warning");
  res.status(204).end();
}
