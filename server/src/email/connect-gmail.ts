// Run once with `npm run gmail`: asks for permission to send email and saves the key in .env.
import { randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;
if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
  throw new Error("Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to .env first.");
}

const envFile = new URL("../../../.env", import.meta.url);
const redirectUri = "http://localhost:3001/callback";
const state = randomBytes(16).toString("hex"); // proves the answer belongs to this run

async function saveRefreshToken(code: string) {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID!,
      client_secret: GOOGLE_CLIENT_SECRET!,
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
    }),
  });
  const data = await response.json();
  if (!data.refresh_token) throw new Error(`Google refused: ${data.error ?? "no refresh token"}`);

  const lines = (await readFile(envFile, "utf8")).trimEnd().split(/\r?\n/);
  const kept = lines.filter((line) => !line.startsWith("GOOGLE_REFRESH_TOKEN="));
  await writeFile(envFile, [...kept, `GOOGLE_REFRESH_TOKEN=${data.refresh_token}`, ""].join("\n"));
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", redirectUri);
  if (url.pathname !== "/callback" || url.searchParams.get("state") !== state) {
    res.writeHead(404).end();
    return;
  }

  let message = "Gmail is connected. Close this tab and restart npm run server.";
  try {
    const code = url.searchParams.get("code");
    if (!code) throw new Error(url.searchParams.get("error") ?? "no code");
    await saveRefreshToken(code);
  } catch (error) {
    message = `Gmail is not connected. ${error instanceof Error ? error.message : error}. Run npm run gmail again.`;
  }
  console.log(message);
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", Connection: "close" }).end(message);
  server.close();
});

server.listen(3001, "localhost", () => {
  const permission = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "https://www.googleapis.com/auth/gmail.send",
    access_type: "offline",
    prompt: "consent", // without it, Google sends the refresh token only the first time
    state,
  });
  console.log(`\nOpen this link and allow LuckySwan to send email:\n\nhttps://accounts.google.com/o/oauth2/v2/auth?${permission}\n`);
});
