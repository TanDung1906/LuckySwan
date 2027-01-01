import { randomInt } from "node:crypto";
import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { sendEmail } from "../../email/send-email.js";
import { log } from "../../shared/log.js";
import { clearUses, countUse, giveBack, placeOf, readUses } from "./limits.js";
import { parseEmail } from "./parse-email.js";
import { hashPassword, verifyPassword } from "./password.js";
import { startSession } from "./session.js";

/** Seconds, not clock times, because the user's clock can be wrong. */
type CodeStatus = { sent: boolean; expiresIn: number; resendIn: number; sendsLeft: number };

const emails = {
  vi: { subject: "Mã LuckySwan của bạn", text: "là mã của bạn. Mã dùng được trong 3 phút. Nếu bạn không yêu cầu mã này, hãy bỏ qua email." },
  en: { subject: "Your LuckySwan code", text: "is your code. It works for 3 minutes. If you did not ask for it, ignore this email." },
};

// Each place gets its own 3 codes a day, so a stranger who asks for codes cannot use up the owner's.
// The limit for the whole account only stops a flood of emails from many places.
const day = 24 * 60;
const codesPerPlace = 3;
const codesPerAccount = 15;
const keysOf = (userId: string, req: Request) => [`codes ${userId} ${placeOf(req)}`, `codes ${userId}`];

/** Sends a new code if allowed: only after the last one expires, and at most 3 in 24 hours. */
export async function sendCode(req: Request, userId: string, email: string): Promise<CodeStatus> {
  const keys = keysOf(userId, req);
  const [mine, all] = await Promise.all(keys.map(readUses));
  if (mine.uses >= codesPerPlace || all.uses >= codesPerAccount) return getCodeStatus(userId, req);

  const code = String(randomInt(1_000_000)).padStart(6, "0");
  const hash = await hashPassword(code);
  const { rowCount } = await db.query(
    `INSERT INTO email_codes (user_id, code_hash, expires_at)
     VALUES ($1, $2, now() + interval '3 minutes')
     ON CONFLICT (user_id) DO UPDATE
       SET code_hash = excluded.code_hash, expires_at = excluded.expires_at, attempts = 0, sent_at = now()
       WHERE email_codes.expires_at <= now()`,
    [userId, hash],
  );

  if (rowCount) {
    await Promise.all(keys.map((key) => countUse(key, day)));
    try {
      const { rows } = await db.query<{ language: keyof typeof emails | null }>("SELECT language FROM profiles WHERE user_id = $1", [userId]);
      const { subject, text } = emails[rows[0]?.language ?? "vi"];
      await sendEmail(email, subject, `${code} ${text}`);
    } catch (error) {
      // The account is already saved, so do not fail the request. Nothing was sent, so do not count it.
      console.error("Could not send the code:", error);
      await log(userId, "Could not send a code by email", (error as Error).message, "error");
      await Promise.all([
        db.query("DELETE FROM email_codes WHERE user_id = $1 AND code_hash = $2", [userId, hash]),
        ...keys.map(giveBack),
      ]);
    }
  }

  return getCodeStatus(userId, req);
}

export async function getCodeStatus(userId: string, req: Request): Promise<CodeStatus> {
  const [mine, all] = await Promise.all(keysOf(userId, req).map(readUses));
  const { rows } = await db.query<{ expiresIn: number }>(
    `SELECT greatest(0, ceil(extract(epoch FROM expires_at - now())))::int AS "expiresIn" FROM email_codes WHERE user_id = $1`,
    [userId],
  );
  const expiresIn = rows[0]?.expiresIn ?? 0;
  const closed = Math.max(mine.uses >= codesPerPlace ? mine.wait : 0, all.uses >= codesPerAccount ? all.wait : 0);
  return {
    sent: rows.length > 0,
    expiresIn,
    resendIn: Math.max(expiresIn, closed),
    sendsLeft: closed ? 0 : codesPerPlace - mine.uses,
  };
}

/** Checks the email and code in the request. Returns the user id, or answers with the error itself. A code works once. */
export async function redeemCode(req: Request, res: Response): Promise<string | undefined> {
  const email = parseEmail(req.body?.email);
  const code = req.body?.code;
  const refuse = () => {
    res.status(400).json({ field: "code" });
    return undefined;
  };
  if (!email || typeof code !== "string" || !/^\d{6}$/.test(code)) return refuse();

  const tooMany = () => {
    res.status(429).json({ error: "Too many wrong codes" });
    return undefined;
  };
  const { rows } = await db.query<{ user_id: string; code_hash: string }>(
    "SELECT user_id, code_hash FROM email_codes JOIN users ON users.id = user_id WHERE email = $1 AND expires_at > now()",
    [email],
  );
  if (!rows[0]) return refuse();
  const { user_id: userId, code_hash: hash } = rows[0];

  // Count the try before checking it, so many requests at once cannot pass the limits.
  // 5 for each place, so a stranger cannot use up the owner's tries, and 20 for all places together.
  const { uses } = await countUse(`tries ${hash} ${placeOf(req)}`, 3);
  if (uses > 5) return tooMany();
  const { rowCount: counted } = await db.query(
    "UPDATE email_codes SET attempts = attempts + 1 WHERE user_id = $1 AND code_hash = $2 AND attempts < 20",
    [userId, hash],
  );
  if (!counted) return tooMany();
  if (!(await verifyPassword(code, hash))) return uses === 5 ? tooMany() : refuse();

  // Two requests with the same code can both get here. Only the one that deletes it may go on.
  const { rowCount } = await db.query("DELETE FROM email_codes WHERE user_id = $1 AND code_hash = $2", [userId, hash]);
  if (!rowCount) return refuse();
  await Promise.all(keysOf(userId, req).map(clearUses)); // the owner was here, so the count starts again
  return userId;
}

export async function verifyEmail(req: Request, res: Response) {
  const userId = await redeemCode(req, res);
  if (!userId) return;

  await db.query("UPDATE users SET email_verified_at = now() WHERE id = $1", [userId]);
  await log(userId, "Confirmed the email");
  await startSession(res, userId, req.body.remember === true);
  res.json({ ok: true });
}

export async function resendCode(req: Request, res: Response) {
  const email = parseEmail(req.body?.email);
  if (email) {
    const { rows } = await db.query<{ id: string; email: string }>(
      "SELECT id, email FROM users WHERE email = $1 AND email_verified_at IS NULL AND blocked_at IS NULL",
      [email],
    );
    if (rows[0]) {
      res.json({ code: await sendCode(req, rows[0].id, rows[0].email) });
      return;
    }
  }
  res.status(404).json({ error: "No account is waiting for a code" });
}
