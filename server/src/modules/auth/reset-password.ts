import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { clearUses } from "./limits.js";
import { loginKey } from "./login.js";
import { parseEmail } from "./parse-email.js";
import { hashPassword } from "./password.js";
import { startSession } from "./session.js";
import { sendCode, redeemCode } from "./verify-email.js";

/** Sends a code to set a new password. The page also calls this to send another one. */
export async function forgotPassword(req: Request, res: Response) {
  const email = parseEmail(req.body?.email);
  if (!email) {
    res.status(400).json({ field: "email" });
    return;
  }
  const { rows } = await db.query<{ id: string; blocked_at: Date | null }>("SELECT id, blocked_at FROM users WHERE email = $1", [email]);
  // Saying "no account" gives nothing new away: sign-up already tells when an email is taken.
  if (!rows[0]) {
    res.status(404).json({ field: "email" });
    return;
  }
  if (rows[0].blocked_at) {
    res.status(403).json({ blocked: true }); // a new password would not let them in
    return;
  }
  res.json({ code: await sendCode(req, rows[0].id, email) });
}

export async function resetPassword(req: Request, res: Response) {
  const password = req.body?.password;
  // Checked before the code, so a short password does not use up a try.
  if (typeof password !== "string" || password.length < 8) {
    res.status(400).json({ field: "password" });
    return;
  }
  const userId = await redeemCode(req, res);
  if (!userId) return;

  // Signs out every device, in case someone else knew the old password.
  // The code came by email, so the email is confirmed too.
  await db.query(
    `WITH old_sessions AS (DELETE FROM sessions WHERE user_id = $1)
     UPDATE users SET password_hash = $2, email_verified_at = coalesce(email_verified_at, now()) WHERE id = $1`,
    [userId, await hashPassword(password)],
  );
  await clearUses(loginKey(parseEmail(req.body.email)!, req)); // they had tried the old password too often
  await log(userId, "Set a new password");
  await startSession(res, userId, false);
  res.json({ ok: true });
}
