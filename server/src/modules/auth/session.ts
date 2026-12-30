import { randomBytes } from "node:crypto";
import type { CookieOptions, Request, Response } from "express";
import { db } from "../../database/pool.js";
import { hashToken, readTokenHash } from "../../shared/current-user.js";

const cookie: CookieOptions = {
  httpOnly: true, // JavaScript in the page cannot read it
  sameSite: "lax", // other websites cannot send it with their POST requests
  secure: process.env.NODE_ENV === "production", // HTTPS only once deployed
};

/**
 * The browser keeps the token, the database keeps only its hash.
 * Remembered: 30 days. Otherwise until the browser closes, and never more than 1 day.
 */
export async function startSession(res: Response, userId: string, remember: boolean) {
  const days = remember ? 30 : 1;
  const token = randomBytes(32).toString("hex");
  await db.query("DELETE FROM sessions WHERE expires_at < now()");
  await db.query(
    "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + make_interval(days => $3))",
    [hashToken(token), userId, days],
  );
  res.cookie("session", token, remember ? { ...cookie, maxAge: days * 24 * 60 * 60 * 1000 } : cookie);
}

export async function me(req: Request, res: Response) {
  const tokenHash = readTokenHash(req);
  if (tokenHash) {
    const { rows } = await db.query(
      `SELECT display_name AS name, role, certificates.name AS certificate, asked_certificate AS "askedCertificate",
         EXISTS (SELECT FROM attempts JOIN tests ON tests.id = test_id WHERE attempts.user_id = users.id AND is_placement
           AND tests.certificate_id = profiles.certificate_id AND submitted_at IS NOT NULL) AS "testDone"
       FROM sessions JOIN users ON users.id = sessions.user_id JOIN profiles ON profiles.user_id = users.id
         LEFT JOIN certificates ON certificates.id = certificate_id
       WHERE token_hash = $1 AND expires_at > now() AND blocked_at IS NULL`,
      [tokenHash],
    );
    if (rows[0]) {
      res.json(rows[0]);
      return;
    }
  }
  res.status(401).json({ error: "Not signed in" });
}

export async function logout(req: Request, res: Response) {
  const tokenHash = readTokenHash(req);
  if (tokenHash) await db.query("DELETE FROM sessions WHERE token_hash = $1", [tokenHash]);
  res.clearCookie("session", cookie);
  res.status(204).end();
}
