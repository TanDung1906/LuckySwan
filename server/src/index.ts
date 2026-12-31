import { app } from "./app.js";
import { db } from "./database/pool.js";
import { markLostJobs } from "./modules/papers/jobs.js";
import { startNext } from "./modules/papers/papers.js";

const port = Number(process.env.PORT ?? 3000);

const hadWork = await markLostJobs();
await db.query("DELETE FROM logs WHERE at < now() - interval '90 days'");

app.listen(port, "127.0.0.1", (error) => {
  if (error) throw error;
  console.log(`Server is running at http://localhost:${port}`);
  if (hadWork) startNext(null).catch(console.error);
});
