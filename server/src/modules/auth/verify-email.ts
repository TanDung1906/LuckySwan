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
type CodeStatus = { expiresIn: number; resendIn: number; sendsLeft: number };
type Purpose = "signup" | "reset";

const emails = {
  code: {
    vi: { subject: "Mã LuckySwan của bạn", text: "là mã của bạn. Mã dùng được trong 3 phút. Nếu bạn không yêu cầu mã này, hãy bỏ qua email." },
    en: { subject: "Your LuckySwan code", text: "is your code. It works for 3 minutes. If you did not ask for it, ignore this email." },
  },
  taken: {
    vi: { subject: "Bạn đã có tài khoản LuckySwan", text: "Có người vừa đăng ký LuckySwan bằng email này, nhưng email đã có tài khoản. Nếu là bạn, hãy đăng nhập, hoặc chọn Quên mật khẩu. Nếu không phải bạn, hãy bỏ qua email." },
    en: { subject: "You already have a LuckySwan account", text: "Someone just signed up to LuckySwan with this email, but it already has an account. If it was you, sign in, or choose Forgot password. If it was not you, ignore this email." },
  },
  inactive: {
    vi: { subject: "Tài khoản LuckySwan đang tạm khoá", text: "Tài khoản dùng email này đang tạm khoá, nên chúng mình không gửi mã. Hãy viết cho chúng mình ở trang Liên hệ." },
    en: { subject: "Your LuckySwan account is inactive", text: "The account with this email is inactive, so we did not send a code. Write to us on the Contact page." },
  },
};

// Each place gets its own 3 codes a day, so a stranger who asks for codes cannot use up the owner's.
// The limit for the whole account only stops a flood of emails from many places.
const day = 24 * 60;
const codesPerPlace = 3;
const codesPerAccount = 15;
const codeMinutes = 3;
// All counted by email, also for emails without an account, so the answers never tell which ones have one.
const keysOf = (purpose: Purpose, email: string, req: Request) => [`codes ${purpose} ${email} ${placeOf(req)}`, `codes ${purpose} ${email}`];
const waitKey = (purpose: Purpose, email: string) => `code ${purpose} ${email}`;
const triesKey = (email: string, req: Request) => `tries ${email} ${placeOf(req)}`;

/** Emails on their way. Tests wait for them. */
export const sending = new Set<Promise<void>>();

/**
 * Sends a new code if allowed: only after the last one expires, and at most 3 in 24 hours.
 * Does not wait for the email, and answers the same with and without an account: the email itself tells its owner more.
 */
export async function sendCode(purpose: Purpose, email: string, req: Request): Promise<CodeStatus> {
  const keys = keysOf(purpose, email, req);
  const [mine, all] = await Promise.all(keys.map(readUses));
  const mayOpen = mine.uses < codesPerPlace && all.uses < codesPerAccount;
  if (mayOpen && (await countUse(waitKey(purpose, email), codeMinutes)).uses === 1) {
    await Promise.all([...keys.map((key) => countUse(key, day)), clearUses(triesKey(email, req))]);
    const job = deliver(purpose, email, keys).catch((error) => console.error("Could not send the code:", error));
    sending.add(job);
    void job.finally(() => sending.delete(job));
  }
  return getCodeStatus(purpose, email, req);
}

async function deliver(purpose: Purpose, email: string, keys: string[]) {
  const { rows } = await db.query<{ id: string; verified: boolean; blocked: boolean; language: "vi" | "en" | null }>(
    `SELECT id, email_verified_at IS NOT NULL AS verified, blocked_at IS NOT NULL AS blocked, language
     FROM users LEFT JOIN profiles ON user_id = id WHERE email = $1`,
    [email],
  );
  const user = rows[0];
  if (!user) return;
  const kind = user.blocked ? "inactive" : purpose === "signup" && user.verified ? "taken" : "code";
  const { subject, text } = emails[kind][user.language ?? "vi"];
  try {
    if (kind !== "code") return await sendEmail(email, subject, text);
    const code = String(randomInt(1_000_000)).padStart(6, "0");
    await db.query(
      `INSERT INTO email_codes (user_id, code_hash, expires_at)
       VALUES ($1, $2, now() + $3 * interval '1 minute')
       ON CONFLICT (user_id) DO UPDATE
         SET code_hash = excluded.code_hash, expires_at = excluded.expires_at, attempts = 0, sent_at = now()`,
      [user.id, await hashPassword(code), codeMinutes],
    );
    await sendEmail(email, subject, `${code} ${text}`);
  } catch (error) {
    // Nothing was sent, so do not count it.
    console.error("Could not send the code:", error);
    await Promise.all([log(user.id, "Could not send a code by email", (error as Error).message, "error"), clearUses(waitKey(purpose, email)), ...keys.map(giveBack)]);
  }
}

export async function getCodeStatus(purpose: Purpose, email: string, req: Request): Promise<CodeStatus> {
  const [mine, all, { wait: expiresIn }] = await Promise.all([...keysOf(purpose, email, req), waitKey(purpose, email)].map(readUses));
  const closed = Math.max(mine.uses >= codesPerPlace ? mine.wait : 0, all.uses >= codesPerAccount ? all.wait : 0);
  return { expiresIn, resendIn: Math.max(expiresIn, closed), sendsLeft: closed ? 0 : codesPerPlace - mine.uses };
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
  // Count the try before checking it, so many requests at once cannot pass the limits.
  // 5 for each place, so a stranger cannot use up the owner's tries, and 20 for all places together.
  const tries = triesKey(email, req);
  const { uses } = await countUse(tries, codeMinutes);
  if (uses > 5) return tooMany();
  const { rows } = await db.query<{ user_id: string; code_hash: string }>(
    `UPDATE email_codes SET attempts = attempts + 1 FROM users
     WHERE users.id = user_id AND email = $1 AND expires_at > now() AND attempts < 20 RETURNING user_id, code_hash`,
    [email],
  );
  const isRight = await verifyPassword(code, rows[0]?.code_hash);
  if (!rows[0] || !isRight) return uses === 5 ? tooMany() : refuse();
  const { user_id: userId, code_hash: hash } = rows[0];

  // Two requests with the same code can both get here. Only the one that deletes it may go on.
  const { rowCount } = await db.query("DELETE FROM email_codes WHERE user_id = $1 AND code_hash = $2", [userId, hash]);
  if (!rowCount) return refuse();
  // The owner was here, so the count starts again.
  const purposes: Purpose[] = ["signup", "reset"];
  await Promise.all([tries, ...purposes.flatMap((purpose) => [waitKey(purpose, email), ...keysOf(purpose, email, req)])].map(clearUses));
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
  if (!email) return void res.status(400).json({ field: "email" });
  res.json({ code: await sendCode("signup", email, req) });
}
