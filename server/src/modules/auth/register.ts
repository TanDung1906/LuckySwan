import type { Request, Response } from "express";
import pg from "pg";
import { db } from "../../database/pool.js";
import { hashPassword } from "./password.js";
import { sendCode } from "./verify-email.js";

export async function register(req: Request, res: Response) {
  const { name, email, phone = "", password } = req.body ?? {};
  const invalid = (field: string) => void res.status(400).json({ field });

  if (typeof name !== "string" || !name.trim()) return invalid("name");
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+$/.test(email.trim())) return invalid("email");
  if (typeof password !== "string" || password.length < 8) return invalid("password");
  if (typeof phone !== "string") return invalid("phone");
  const phoneDigits = phone.replace(/[\s.-]/g, "");
  if (phoneDigits && !/^0\d{9}$/.test(phoneDigits)) return invalid("phone");

  const cleanEmail = email.trim().toLowerCase();
  let userId: string;
  try {
    // One statement, so the user and the profile are saved together or not at all.
    const { rows } = await db.query<{ user_id: string }>(
      `WITH new_user AS (
         INSERT INTO users (email, phone, password_hash) VALUES ($1, $2, $3) RETURNING id
       )
       INSERT INTO profiles (user_id, display_name) SELECT id, $4 FROM new_user
       RETURNING user_id`,
      // No phone is saved as null: the UNIQUE rule allows many nulls but only one "".
      [cleanEmail, phoneDigits || null, await hashPassword(password), name.trim()],
    );
    userId = rows[0].user_id;
  } catch (error) {
    // 23505: a UNIQUE rule in the database was broken.
    if (error instanceof pg.DatabaseError && error.code === "23505") {
      res.status(409).json({ field: error.constraint === "users_phone_key" ? "phone" : "email" });
      return;
    }
    throw error;
  }
  res.status(201).json({ code: await sendCode(userId, cleanEmail) });
}
