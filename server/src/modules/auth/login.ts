import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { clearUses, countUse, giveBack, placeOf } from "./limits.js";
import { parseEmail } from "./parse-email.js";
import { hashPassword, isOldHash, verifyPassword } from "./password.js";
import { startSession } from "./session.js";
import { getCodeStatus } from "./verify-email.js";

const minutes = 15;

/** Wrong passwords of one account from one place. Not of the account alone: then a stranger could keep its owner out. */
export const loginKey = (email: string, req: Request) => `login ${email} ${placeOf(req)}`;

export async function login(req: Request, res: Response) {
  const email = parseEmail(req.body?.email);
  const password = req.body?.password;
  const refuse = () => void res.status(401).json({ error: "Wrong email or password" });
  if (!email || typeof password !== "string") return refuse();

  // 5 wrong tries for one account, and 50 for all accounts together, which is enough for people who share a network.
  // shortcut: someone with many networks gets 5 tries from each, add a captcha if the logs show that
  const [mine, place] = [loginKey(email, req), `login ${placeOf(req)}`];
  let count = await countUse(mine, minutes);
  let tooMany = count.uses > 5;
  if (!tooMany) {
    count = await countUse(place, minutes);
    tooMany = count.uses > 50;
  }
  if (tooMany) {
    res.status(429).json({ wait: count.wait });
    return;
  }

  const { rows } = await db.query<{ id: string; password_hash: string | null; email_verified_at: Date | null; blocked_at: Date | null }>(
    "SELECT id, password_hash, email_verified_at, blocked_at FROM users WHERE email = $1",
    [email],
  );
  const user = rows[0];

  // password_hash is null when the account only uses Google.
  // Same answer for a wrong email and a wrong password, so it does not say which one was right.
  const isRight = await verifyPassword(password, user?.password_hash);
  if (!user?.password_hash || !isRight) {
    if (user) await log(user.id, "Wrong password", "", "warning");
    return refuse();
  }
  await Promise.all([clearUses(mine), giveBack(place)]);
  if (isOldHash(user.password_hash)) {
    // Only if it is still the same password: a reset at this moment must win.
    await db.query("UPDATE users SET password_hash = $3 WHERE id = $1 AND password_hash = $2", [user.id, user.password_hash, await hashPassword(password)]);
  }

  if (user.blocked_at) {
    await log(user.id, "Inactive user tried to sign in", "", "warning");
    res.status(403).json({ blocked: true });
    return;
  }

  if (!user.email_verified_at) {
    // Only report the current code. The user decides when to send a new one.
    res.status(403).json({ code: await getCodeStatus("signup", email, req) });
    return;
  }

  await startSession(res, user.id, req.body.remember === true);
  await log(user.id, "Signed in");
  res.json({ ok: true });
}
