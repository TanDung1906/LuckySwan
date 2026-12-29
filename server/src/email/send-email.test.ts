import assert from "node:assert/strict";
import { test } from "node:test";
import nodemailer from "nodemailer";
import { sendEmail } from "./send-email.js";

test("sends from the Gmail account in .env, without the spaces in the password", async (t) => {
  process.env.GMAIL_USER = "sender@example.com";
  process.env.GMAIL_APP_PASSWORD = "abcd efgh ijkl mnop";
  const sendMail = t.mock.fn(async (_mail: unknown) => {});
  const createTransport = t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));

  await sendEmail("test@example.com", "Hello", "123456 is your code.");

  const [options] = createTransport.mock.calls[0].arguments as unknown as [{ auth: unknown }];
  assert.deepEqual(options.auth, { user: "sender@example.com", pass: "abcdefghijklmnop" });
  assert.deepEqual(sendMail.mock.calls[0].arguments[0], {
    from: { name: "LuckySwan", address: "sender@example.com" },
    to: "test@example.com",
    subject: "Hello",
    text: "123456 is your code.",
  });
});

test("never prints a code on the real website", async () => {
  delete process.env.GMAIL_USER;
  process.env.NODE_ENV = "production";
  await assert.rejects(sendEmail("test@example.com", "Hello", "123456"), /GMAIL_USER/);
});
