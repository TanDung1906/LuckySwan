import { createHash } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { db } from "../database/pool.js";

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export function readTokenHash(req: Request): string | undefined {
  const token = req.headers.cookie?.match(/(?:^|; )session=([0-9a-f]{64})(?:;|$)/)?.[1];
  return token && hashToken(token);
}

/** Put this before routes that need a signed-in user. They read the id from res.locals.userId. */
export async function requireUser(req: Request, res: Response, next: NextFunction) {
  const tokenHash = readTokenHash(req);
  if (tokenHash) {
    const { rows } = await db.query<{ user_id: string }>(
      "SELECT user_id FROM sessions WHERE token_hash = $1 AND expires_at > now()",
      [tokenHash],
    );
    if (rows[0]) {
      res.locals.userId = rows[0].user_id;
      next();
      return;
    }
  }
  res.status(401).json({ error: "Not signed in" });
}
