import assert from "node:assert/strict";
import { test } from "node:test";
import { sendEmail } from "./send-email.js";

test("sends through Gmail, reuses the access token, and reports a refusal", async (t) => {
  process.env.GOOGLE_REFRESH_TOKEN = "refresh";
  const calls: { url: string; init: RequestInit }[] = [];
  let gmailStatus = 200;
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    if (url.includes("oauth2")) return Response.json({ access_token: "access", expires_in: 3600 });
    return new Response("{}", { status: gmailStatus });
  });

  await sendEmail("test@example.com", "Hello", "123456 is your code.");
  await sendEmail("test@example.com", "Hello", "Again");
  assert.equal(calls.filter((call) => call.url.includes("oauth2")).length, 1);

  const { headers, body } = calls[1].init;
  assert.equal((headers as Record<string, string>).Authorization, "Bearer access");
  const message = Buffer.from(JSON.parse(body as string).raw, "base64url").toString();
  assert.match(message, /^To: test@example\.com\r\nSubject: Hello\r\n[^]*\r\n\r\n123456 is your code\.$/);

  gmailStatus = 403;
  await assert.rejects(sendEmail("test@example.com", "Hello", "Refused"), /403/);
});
