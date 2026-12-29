import type { AddressInfo } from "node:net";
import { after } from "node:test";

/** Starts the app and returns its address. Stops it when the tests end. The default database does not exist. */
export async function startServer(databaseUrl = "postgres://nobody@127.0.0.1:1/none"): Promise<string> {
  process.env.DATABASE_URL = databaseUrl;
  const { app } = await import("../app.js");
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  after(() => server.close());
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}
