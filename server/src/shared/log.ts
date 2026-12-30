import { db } from "../database/pool.js";

/** Saves what happened, for the Logs page. A log that fails never stops the request. */
export async function log(userId: string | null, action: string, detail = "", level: "info" | "warning" | "error" = "info") {
  try {
    await db.query("INSERT INTO logs (user_id, action, detail, level) VALUES ($1, $2, $3, $4)", [
      userId,
      action,
      detail.replaceAll("\0", "").slice(0, 1000),
      level,
    ]);
  } catch (error) {
    console.error("Could not save a log:", (error as Error).message);
  }
}
