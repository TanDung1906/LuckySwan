import type { Request } from "express";
import { db } from "../../database/pool.js";
import { hashToken } from "../../shared/current-user.js";

/** What counts as one place: the network address. A home has one IPv6 network but endless addresses in it, so only the network part counts. */
export function placeOf(req: Request): string {
  const ip = (req.ip ?? "").replace(/^::ffff:(?=\d+\.)/, "");
  if (!ip.includes(":")) return ip;
  const [start, end] = ip.split("::").map((part) => (part ? part.split(":") : []));
  const zeros = end ? Array(Math.max(0, 8 - start.length - end.length)).fill("0") : [];
  return [...start, ...zeros, ...(end ?? [])].slice(0, 4).join(":");
}

/** Counts one use, and returns how many there are and the seconds until the count starts again. Count before the check, so many requests at once cannot pass. */
export async function countUse(key: string, minutes: number): Promise<{ uses: number; wait: number }> {
  await db.query("DELETE FROM limits WHERE ends_at <= now()");
  const { rows } = await db.query<{ uses: number; wait: number }>(
    `INSERT INTO limits (key, uses, ends_at) VALUES ($1, 1, now() + $2 * interval '1 minute')
     ON CONFLICT (key) DO UPDATE SET uses = limits.uses + 1
     RETURNING uses, greatest(1, ceil(extract(epoch FROM ends_at - now())))::int AS wait`,
    [hashToken(key), minutes],
  );
  return rows[0];
}

/** The count so far, without adding to it. */
export async function readUses(key: string): Promise<{ uses: number; wait: number }> {
  const { rows } = await db.query<{ uses: number; wait: number }>(
    "SELECT uses, ceil(extract(epoch FROM ends_at - now()))::int AS wait FROM limits WHERE key = $1 AND ends_at > now()",
    [hashToken(key)],
  );
  return rows[0] ?? { uses: 0, wait: 0 };
}

/** Takes one use back, when it turned out to be fine. */
export async function giveBack(key: string) {
  await db.query("UPDATE limits SET uses = greatest(0, uses - 1) WHERE key = $1", [hashToken(key)]);
}

export async function clearUses(key: string) {
  await db.query("DELETE FROM limits WHERE key = $1", [hashToken(key)]);
}
