import { readdir, readFile } from "node:fs/promises";
import { db } from "./pool.js";

const folder = new URL("../../migrations/", import.meta.url);
const client = await db.connect();

try {
  await client.query("CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY)");
  const { rows } = await client.query<{ name: string }>("SELECT name FROM schema_migrations");
  const applied = new Set(rows.map((row) => row.name));
  const files = (await readdir(folder)).filter((name) => name.endsWith(".sql")).sort();

  for (const name of files) {
    if (applied.has(name)) continue;
    const sql = await readFile(new URL(name, folder), "utf8");
    // One transaction per file, so a failed migration leaves nothing behind.
    await client.query("BEGIN");
    try {
      await client.query(sql);
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [name]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
    console.log(`Applied ${name}`);
  }
  console.log("Database is up to date.");
} finally {
  client.release();
  await db.end();
}
