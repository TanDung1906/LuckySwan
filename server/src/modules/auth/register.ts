import type { Request, Response } from "express";
import pg from "pg";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { isLanguage } from "./language.js";
import { parseEmail } from "./parse-email.js";
import { hashOfNobody, hashPassword, verifyPassword } from "./password.js";
import { sendCode } from "./verify-email.js";

export async function register(req: Request, res: Response) {
  const { name, phone = "", password, language } = req.body ?? {};
  const email = parseEmail(req.body?.email);
  const invalid = (field: string) => void res.status(400).json({ field });

  if (typeof name !== "string" || !name.trim() || name.length > 100 || name.includes("\0")) return invalid("name");
  if (!email) return invalid("email");
  if (typeof password !== "string" || password.length < 8) return invalid("password");
  if (typeof phone !== "string") return invalid("phone");
  const phoneDigits = phone.replace(/[\s.-]/g, "");
  if (phoneDigits && !/^0\d{9}$/.test(phoneDigits)) return invalid("phone");

  const hash = await hashPassword(password);
  try {
    if (phoneDigits) {
      // Looked up first, so this answer is the same for an email with and without an account.
      const { rowCount } = await db.query("SELECT 1 FROM users WHERE phone = $1 AND email_verified_at IS NOT NULL", [phoneDigits]);
      if (rowCount) return void res.status(409).json({ field: "phone" });
      // An account that never confirmed its email, often one with a typo, must not hold the phone number.
      await db.query("UPDATE users SET phone = NULL WHERE phone = $1 AND email_verified_at IS NULL AND email <> $2", [phoneDigits, email]);
    }
    // One statement, so the user and the profile are saved together or not at all.
    const { rows } = await db.query<{ user_id: string }>(
      `WITH new_user AS (
         INSERT INTO users (email, phone, password_hash) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING RETURNING id
       )
       INSERT INTO profiles (user_id, display_name, language) SELECT id, $4, $5 FROM new_user
       RETURNING user_id`,
      // No phone is saved as null: the UNIQUE rule allows many nulls but only one "".
      [email, phoneDigits || null, hash, name.trim(), isLanguage(language) ? language : null],
    );
    if (rows[0]) await log(rows[0].user_id, "Created an account");
    await dropUnsurePassword(email, password);
  } catch (error) {
    // 23505: a UNIQUE rule in the database was broken, here by two sign-ups with one phone number at once.
    if (error instanceof pg.DatabaseError && error.code === "23505") {
      res.status(409).json({ field: "phone" });
      return;
    }
    throw error;
  }
  // The same answer when the email already has an account. Its owner reads that in the email.
  res.status(201).json({ code: await sendCode("signup", email, req) });
}

/**
 * Two sign-ups with different passwords for an email that is not confirmed: one of them may be a stranger.
 * So neither password stays, and the owner of the email sets a new one.
 */
async function dropUnsurePassword(email: string, password: string) {
  const { rows } = await db.query<{ id: string; password_hash: string | null }>("SELECT id, password_hash FROM users WHERE email = $1 AND email_verified_at IS NULL", [email]);
  if (await verifyPassword(password, rows[0]?.password_hash)) return;
  if (rows[0]) await db.query("UPDATE users SET password_hash = $2 WHERE id = $1 AND email_verified_at IS NULL", [rows[0].id, await hashOfNobody()]);
}
