import { randomUUID } from "node:crypto";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";

type Table = "books" | "tests";
type Work = (signal: AbortSignal, report: (progress: string) => Promise<void>) => Promise<void>;

// shortcut: one job at a time in this process, use a job table once the site has more than one server
let running: { table: Table; id: number; controller: AbortController; done: Promise<void> } | undefined;

type Job = { key: string; table: Table; id: number; name: string; state: "working" | "stopped" | "failed" | "done"; progress: string };
/** The work that is going now or was the last one. Every admin page shows it. */
export let latest: Job | undefined;

/** Starts long work and returns at once. Returns false when other work is still going. The work sets its own final state. `next` runs only after work that went well. */
export function startJob(table: Table, id: number, name: string, userId: string | null, work: Work, next?: () => Promise<unknown>): boolean {
  if (running) return false;
  const controller = new AbortController();
  const setState = (state: string, progress: string) => db.query(`UPDATE ${table} SET state = $2, progress = $3 WHERE id = $1`, [id, state, progress]);
  // Requests that run side by side can report late. They must not hide that the work failed or stopped.
  const job: Job = { key: randomUUID(), table, id, name, state: "working", progress: "Starting" };
  latest = job;
  const report = async (progress: string) => {
    job.progress = progress;
    await db.query(`UPDATE ${table} SET progress = $2 WHERE id = $1 AND state = 'working'`, [id, progress]);
  };

  async function run() {
    try {
      await setState("working", "Starting");
      await work(controller.signal, report);
      job.state = "done";
      await log(userId, "Finished reading", name);
    } catch (error) {
      const stopped = controller.signal.aborted;
      const message = stopped ? "" : (error as Error).message;
      job.state = stopped ? "stopped" : "failed";
      job.progress = message;
      controller.abort(); // ends the requests that are still going
      if (!stopped) console.error(error);
      await setState(stopped ? "stopped" : "failed", message.slice(0, 500)).catch(() => {}); // the database may be the problem
      await log(userId, stopped ? "Stopped reading" : "Reading failed", `${name}. ${message}`, stopped ? "info" : "error");
    } finally {
      running = undefined;
    }
    if (job.state === "done") next?.().catch(console.error);
  }
  running = { table, id, controller, done: Promise.resolve() };
  running.done = run();
  return true;
}

export async function stopJob(table: Table, id: number) {
  if (running?.table !== table || running.id !== id) return;
  running.controller.abort();
  await running.done;
}

/** Work that was going when the server closed. A test goes back to the front of the line. Returns true when there was any. */
export async function markLostJobs(): Promise<boolean> {
  const books = await db.query("UPDATE books SET state = 'stopped' WHERE state = 'working'");
  const tests = await db.query("UPDATE tests SET state = 'stopped', queued_at = '-infinity' WHERE state = 'working'");
  return Boolean(books.rowCount || tests.rowCount);
}
