import type { AddressInfo } from "node:net";
import { after } from "node:test";

/** Starts the app without a database and returns its address. Stops it when the tests end. */
export async function startServer(): Promise<string> {
  process.env.DATABASE_URL = "postgres://nobody@127.0.0.1:1/none";
  const { app } = await import("../app.js");
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  after(() => server.close());
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}
