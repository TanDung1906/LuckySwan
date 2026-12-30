import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { parseEmail } from "./parse-email.js";
import { verifyPassword } from "./password.js";
import { startSession } from "./session.js";
import { getCodeStatus } from "./verify-email.js";

export async function login(req: Request, res: Response) {
  const email = parseEmail(req.body?.email);
  const password = req.body?.password;
  const refuse = () => void res.status(401).json({ error: "Wrong email or password" });
  if (!email || typeof password !== "string") return refuse();

  const { rows } = await db.query<{ id: string; password_hash: string | null; email_verified_at: Date | null; blocked_at: Date | null }>(
    "SELECT id, password_hash, email_verified_at, blocked_at FROM users WHERE email = $1",
    [email],
  );
  const user = rows[0];

  // password_hash is null when the account only uses Google.
  // Same answer for a wrong email and a wrong password, so it does not say which one was right.
  if (!user?.password_hash || !(await verifyPassword(password, user.password_hash))) {
    if (user) await log(user.id, "Wrong password", "", "warning");
    return refuse();
  }

  if (user.blocked_at) {
    await log(user.id, "Blocked user tried to sign in", "", "warning");
    res.status(403).json({ blocked: true });
    return;
  }

  if (!user.email_verified_at) {
    // Only report the current code. The user decides when to send a new one.
    res.status(403).json({ code: await getCodeStatus(user.id) });
    return;
  }

  await startSession(res, user.id, req.body.remember === true);
  await log(user.id, "Signed in");
  res.json({ ok: true });
}
