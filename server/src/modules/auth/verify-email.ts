import { randomInt } from "node:crypto";
import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { sendEmail } from "../../email/send-email.js";
import { hashPassword, verifyPassword } from "./password.js";
import { startSession } from "./session.js";

/** Seconds, not clock times, because the user's clock can be wrong. */
type CodeStatus = { expiresIn: number; resendIn: number; sendsLeft: number };

/** Sends a new code if allowed: one per minute, and after 3 codes a wait of 24 hours. */
export async function sendCode(userId: string, email: string): Promise<CodeStatus> {
  const code = String(randomInt(1_000_000)).padStart(6, "0");
  const { rowCount } = await db.query(
    `INSERT INTO email_codes (user_id, code_hash, expires_at)
     VALUES ($1, $2, now() + interval '5 minutes')
     ON CONFLICT (user_id) DO UPDATE
       SET code_hash = excluded.code_hash, expires_at = excluded.expires_at, attempts = 0, sent_at = now(),
           sends = CASE WHEN email_codes.sent_at <= now() - interval '24 hours' THEN 1 ELSE email_codes.sends + 1 END
       WHERE email_codes.sent_at <= now() - interval '24 hours'
          OR (email_codes.sends < 3 AND email_codes.sent_at <= now() - interval '1 minute')`,
    [userId, await hashPassword(code)],
  );

  if (rowCount) {
    try {
      await sendEmail(email, "Your LuckySwan code", `${code} is your code. It works for 5 minutes.`);
    } catch (error) {
      // The account is already saved, so do not fail the request. Nothing was sent, so do not count it.
      console.error("Could not send the code:", error);
      await db.query(
        `UPDATE email_codes SET expires_at = now(), sent_at = sent_at - interval '1 minute', sends = sends - 1
         WHERE user_id = $1`,
        [userId],
      );
    }
  }

  const { rows } = await db.query<CodeStatus>(
    `SELECT greatest(0, ceil(extract(epoch FROM expires_at - now())))::int AS "expiresIn",
            greatest(0, ceil(extract(epoch FROM sent_at - now()
              + CASE WHEN sends < 3 THEN interval '1 minute' ELSE interval '24 hours' END)))::int AS "resendIn",
            3 - sends AS "sendsLeft"
     FROM email_codes WHERE user_id = $1`,
    [userId],
  );
  return rows[0];
}

export async function verifyEmail(req: Request, res: Response) {
  const { email, code } = req.body ?? {};
  const refuse = () => void res.status(400).json({ field: "code" });
  if (typeof email !== "string" || typeof code !== "string" || !/^\d{6}$/.test(code)) return refuse();

  // Count the attempt before checking it, so many requests at once cannot pass the limit of 5.
  const { rows } = await db.query<{ user_id: string; code_hash: string }>(
    `UPDATE email_codes SET attempts = attempts + 1
     FROM users
     WHERE users.id = user_id AND email = $1 AND expires_at > now() AND attempts < 5
     RETURNING user_id, code_hash`,
    [email.trim().toLowerCase()],
  );
  if (!rows[0] || !(await verifyPassword(code, rows[0].code_hash))) return refuse();

  const userId = rows[0].user_id;
  await db.query("UPDATE users SET email_verified_at = now() WHERE id = $1", [userId]);
  await db.query("DELETE FROM email_codes WHERE user_id = $1", [userId]);
  await startSession(res, userId);
  res.json({ ok: true });
}

export async function resendCode(req: Request, res: Response) {
  const { email } = req.body ?? {};
  if (typeof email === "string") {
    const { rows } = await db.query<{ id: string; email: string }>(
      "SELECT id, email FROM users WHERE email = $1 AND email_verified_at IS NULL",
      [email.trim().toLowerCase()],
    );
    if (rows[0]) {
      res.json({ code: await sendCode(rows[0].id, rows[0].email) });
      return;
    }
  }
  res.status(404).json({ error: "No account is waiting for a code" });
}
