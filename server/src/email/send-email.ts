let access = { token: "", expiresAt: 0 };

/** The refresh token in .env lasts; the access token it buys lasts about an hour, so keep it until then. */
async function getAccessToken(): Promise<string> {
  if (Date.now() < access.expiresAt) return access.token;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID ?? "",
      client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN ?? "",
      grant_type: "refresh_token",
    }),
    signal: AbortSignal.timeout(10_000),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(`Google sign-in failed: ${data.error}`);

  access = { token: data.access_token, expiresAt: Date.now() + (data.expires_in - 60) * 1000 };
  return access.token;
}

export async function sendEmail(to: string, subject: string, text: string) {
  if (!process.env.GOOGLE_REFRESH_TOKEN) {
    // Codes must never end up in the logs of the real website.
    if (process.env.NODE_ENV === "production") throw new Error("Gmail is not connected.");
    console.log(`\nEmail to ${to}\n${subject}\n${text}\n`);
    return;
  }

  const message = [`To: ${to}`, `Subject: ${subject}`, "Content-Type: text/plain; charset=utf-8", "", text].join("\r\n");
  const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${await getAccessToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: Buffer.from(message).toString("base64url") }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Gmail refused the email: ${response.status} ${await response.text()}`);
}
