import nodemailer from "nodemailer";

export async function sendEmail(to: string, subject: string, text: string) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, NODE_ENV } = process.env;

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    // Codes must never end up in the logs of the real website.
    if (NODE_ENV === "production") throw new Error("Add GMAIL_USER and GMAIL_APP_PASSWORD.");
    console.log(`\nEmail to ${to}\n${subject}\n${text}\n`);
    return;
  }

  const gmail = nodemailer.createTransport({
    service: "gmail",
    // Google shows the password in groups of four, so remove the spaces.
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, "") },
    connectionTimeout: 10_000,
    socketTimeout: 10_000,
  });
  await gmail.sendMail({ from: { name: "LuckySwan", address: GMAIL_USER }, to, subject, text });
}
