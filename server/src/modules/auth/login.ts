import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { verifyPassword } from "./password.js";
import { startSession } from "./session.js";
import { sendCode } from "./verify-email.js";

export async function login(req: Request, res: Response) {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  const { rows } = await db.query<{ id: string; email: string; password_hash: string | null; email_verified_at: Date | null }>(
    "SELECT id, email, password_hash, email_verified_at FROM users WHERE email = $1",
    [email.trim().toLowerCase()],
  );
  const user = rows[0];

  // password_hash is null when the account only uses Google.
  // Same answer for a wrong email and a wrong password, so it does not say which one was right.
  if (!user?.password_hash || !(await verifyPassword(password, user.password_hash))) {
    res.status(401).json({ error: "Wrong email or password" });
    return;
  }

  if (!user.email_verified_at) {
    res.status(403).json({ code: await sendCode(user.id, user.email) });
    return;
  }

  await startSession(res, user.id);
  res.json({ ok: true });
}
