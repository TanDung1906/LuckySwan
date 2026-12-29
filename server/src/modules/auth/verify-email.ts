import { randomInt } from "node:crypto";
import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { sendEmail } from "../../email/send-email.js";
import { parseEmail } from "./parse-email.js";
import { hashPassword, verifyPassword } from "./password.js";
import { startSession } from "./session.js";

/** Seconds, not clock times, because the user's clock can be wrong. */
type CodeStatus = { expiresIn: number; resendIn: number; sendsLeft: number };

/** Sends a new code if allowed: only after the last one expires, and after 3 codes a wait of 24 hours. */
export async function sendCode(userId: string, email: string): Promise<CodeStatus> {
  const code = String(randomInt(1_000_000)).padStart(6, "0");
  const { rowCount } = await db.query(
    `INSERT INTO email_codes (user_id, code_hash, expires_at)
     VALUES ($1, $2, now() + interval '3 minutes')
     ON CONFLICT (user_id) DO UPDATE
       SET code_hash = excluded.code_hash, expires_at = excluded.expires_at, attempts = 0, sent_at = now(),
           sends = CASE WHEN email_codes.sent_at <= now() - interval '24 hours' THEN 1 ELSE email_codes.sends + 1 END
       WHERE email_codes.sent_at <= now() - interval '24 hours'
          OR (email_codes.sends < 3 AND email_codes.expires_at <= now())`,
    [userId, await hashPassword(code)],
  );

  if (rowCount) {
    try {
      await sendEmail(email, "Your LuckySwan code", `${code} is your code. It works for 3 minutes.`);
    } catch (error) {
      // The account is already saved, so do not fail the request. Nothing was sent, so do not count it.
      console.error("Could not send the code:", error);
      await db.query(
        `UPDATE email_codes SET expires_at = now(), sends = sends - 1
         WHERE user_id = $1`,
        [userId],
      );
    }
  }

  return getCodeStatus(userId);
}

export async function getCodeStatus(userId: string): Promise<CodeStatus> {
  const { rows } = await db.query<CodeStatus>(
    `SELECT greatest(0, ceil(extract(epoch FROM expires_at - now())))::int AS "expiresIn",
            greatest(0, ceil(extract(epoch FROM
              CASE WHEN sends < 3 THEN expires_at ELSE sent_at + interval '24 hours' END - now())))::int AS "resendIn",
            3 - sends AS "sendsLeft"
     FROM email_codes WHERE user_id = $1`,
    [userId],
  );
  return rows[0] ?? { expiresIn: 0, resendIn: 0, sendsLeft: 3 };
}

export async function verifyEmail(req: Request, res: Response) {
  const email = parseEmail(req.body?.email);
  const code = req.body?.code;
  const refuse = () => void res.status(400).json({ field: "code" });
  if (!email || typeof code !== "string" || !/^\d{6}$/.test(code)) return refuse();

  // Count the attempt before checking it, so many requests at once cannot pass the limit of 5.
  const { rows } = await db.query<{ user_id: string; code_hash: string; attempts: number }>(
    `UPDATE email_codes SET attempts = least(attempts + 1, 6)
     FROM users
     WHERE users.id = user_id AND email = $1 AND expires_at > now()
     RETURNING user_id, code_hash, attempts`,
    [email],
  );
  if (!rows[0]) return refuse();
  const right = rows[0].attempts <= 5 && (await verifyPassword(code, rows[0].code_hash));
  if (!right && rows[0].attempts >= 5) {
    res.status(429).json({ error: "Too many wrong codes" });
    return;
  }
  if (!right) return refuse();

  const userId = rows[0].user_id;
  await db.query("UPDATE users SET email_verified_at = now() WHERE id = $1", [userId]);
  await db.query("DELETE FROM email_codes WHERE user_id = $1", [userId]);
  await startSession(res, userId);
  res.json({ ok: true });
}

export async function resendCode(req: Request, res: Response) {
  const email = parseEmail(req.body?.email);
  if (email) {
    const { rows } = await db.query<{ id: string; email: string }>(
      "SELECT id, email FROM users WHERE email = $1 AND email_verified_at IS NULL",
      [email],
    );
    if (rows[0]) {
      res.json({ code: await sendCode(rows[0].id, rows[0].email) });
      return;
    }
  }
  res.status(404).json({ error: "No account is waiting for a code" });
}
