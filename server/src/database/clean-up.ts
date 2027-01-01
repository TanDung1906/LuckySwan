import { db } from "./pool.js";

// The Privacy page promises these times. Change both together.
async function cleanUp() {
  await db.query("DELETE FROM logs WHERE at < now() - interval '90 days'");
  await db.query("DELETE FROM limits WHERE ends_at <= now()");
}

/** Deletes old rows now and then once a day, because the server can run for months. */
export async function cleanUpEveryDay() {
  await cleanUp();
  // A failed day is not a problem: the next one deletes the same rows.
  setInterval(() => cleanUp().catch((error) => console.error("Could not delete old rows:", error)), 24 * 60 * 60 * 1000).unref();
}
