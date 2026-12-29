// Needs a spare database: set TEST_DATABASE_URL and run the migrations on it. Skipped otherwise.
import assert from "node:assert/strict";
import { after, describe, mock, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("accounts with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  delete process.env.GMAIL_USER; // codes go to console.log, never to a real inbox
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");

  const run = Date.now();
  let count = 0;
  const codes = new Map<string, string[]>();
  mock.method(console, "log", (text: string) => {
    const found = /Email to (\S+)[^]*?(\d{6}) is your code/.exec(text);
    if (found) codes.set(found[1], [...(codes.get(found[1]) ?? []), found[2]]);
  });
  after(async () => {
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@example.com`]);
    await db.end();
  });

  const newUser = () => ({ name: "Test", email: `u${++count}.${run}@example.com`, phone: "", password: "password1" });
  const newPhone = () => `0${String(run + ++count).slice(-9)}`;
  const latest = (email: string) => codes.get(email)!.at(-1)!;
  const sent = (email: string) => codes.get(email)?.length ?? 0;
  const wrong = (email: string) => (latest(email) === "000000" ? "000001" : "000000");

  async function post(path: string, body: unknown, cookie = "") {
    const response = await fetch(`${url}/api/auth/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", cookie },
      body: JSON.stringify(body),
    });
    const text = await response.text();
    const session = response.headers.get("set-cookie")?.split(";")[0] ?? "";
    return { status: response.status, data: text.startsWith("{") ? JSON.parse(text) : undefined, session };
  }
  const me = async (cookie: string) => (await fetch(`${url}/api/auth/me`, { headers: { cookie } })).status;
  const change = (email: string, set: string) =>
    db.query(`UPDATE email_codes SET ${set} FROM users WHERE user_id = id AND email = $1`, [email]);
  const expire = (email: string) => change(email, "expires_at = now()");

  async function verified() {
    const user = { ...newUser(), phone: newPhone() };
    await post("register", user);
    const { session } = await post("verify-email", { email: user.email, code: latest(user.email) });
    return { ...user, session };
  }

  test("saves a clean account and never the password", async () => {
    const user = { ...newUser(), name: "  Test ", phone: "0" + newPhone().slice(1, 4) + " " + newPhone().slice(4) };
    assert.equal((await post("register", { ...user, email: ` ${user.email.toUpperCase()} ` })).status, 201);
    const { rows } = await db.query("SELECT * FROM users JOIN profiles ON user_id = id WHERE email = $1", [user.email]);
    assert.equal(rows[0].display_name, "Test");
    assert.match(rows[0].phone, /^0\d{9}$/);
    assert.equal(rows[0].role, "user");
    assert.ok(!rows[0].password_hash.includes(user.password));
  });

  test("ignores a role sent by the browser", async () => {
    const user = newUser();
    await post("register", { ...user, role: "admin", email_verified_at: "2020-01-01" });
    const { rows } = await db.query("SELECT role, email_verified_at FROM users WHERE email = $1", [user.email]);
    assert.deepEqual(rows[0], { role: "user", email_verified_at: null });
  });

  test("one account per email, even when requests arrive together", async () => {
    const user = newUser();
    const replies = await Promise.all([1, 2, 3, 4, 5].map(() => post("register", user)));
    assert.deepEqual(replies.map((reply) => reply.status).sort(), [201, 409, 409, 409, 409]);
    assert.equal(sent(user.email), 1);
  });

  test("a phone number belongs to one confirmed account", async () => {
    const owner = await verified();
    const reply = await post("register", { ...newUser(), phone: owner.phone });
    assert.equal(reply.status, 409);
    assert.equal(reply.data.field, "phone");
  });

  test("after a typo in the email, the same phone number works with the right email", async () => {
    const phone = newPhone();
    await post("register", { ...newUser(), phone });
    assert.equal((await post("register", { ...newUser(), phone })).status, 201);
  });

  test("refuses strange input without crashing", async () => {
    const cases: Record<string, string>[] = [
      { name: "a\0b" },
      { name: "a".repeat(101) },
      { email: "a\0b@example.com" },
      { email: "İ@example.com" },
      { email: "x,other@example.com" },
      { email: "a<b@example.com>" },
      { email: "a@b" },
    ];
    for (const bad of cases) {
      const reply = await post("register", { ...newUser(), ...bad });
      assert.equal(reply.status, 400, JSON.stringify(bad).slice(0, 60));
      assert.equal(reply.data.field, Object.keys(bad)[0]);
    }
    assert.equal((await post("login", { email: "a\0b@example.com", password: "password1" })).status, 401);
  });

  test("signing in before confirming asks for the code and sends nothing", async () => {
    const user = newUser();
    await post("register", user);
    assert.equal((await post("login", { ...user, password: "wrong password" })).status, 401);
    const reply = await post("login", user);
    assert.equal(reply.status, 403);
    assert.equal(reply.session, "");
    await expire(user.email);
    assert.equal((await post("login", user)).data.code.expiresIn, 0);
    assert.equal(sent(user.email), 1);
  });

  test("a code works once, and only for its own account", async () => {
    const [a, b] = [newUser(), newUser()];
    await Promise.all([post("register", a), post("register", b)]);
    if (latest(a.email) !== latest(b.email)) {
      assert.equal((await post("verify-email", { email: a.email, code: latest(b.email) })).status, 400);
    }
    const replies = await Promise.all([a, b].map(({ email }) => post("verify-email", { email, code: latest(email) })));
    assert.deepEqual(replies.map((reply) => reply.status), [200, 200]);
    assert.equal(await me(replies[0].session), 200);
    assert.equal((await post("verify-email", { email: a.email, code: latest(a.email) })).status, 400);
  });

  test("five wrong tries block the code and say so", async () => {
    const { email, ...rest } = newUser();
    await post("register", { email, ...rest });
    const replies = await Promise.all(Array.from({ length: 20 }, () => post("verify-email", { email, code: wrong(email) })));
    assert.equal(replies.filter((reply) => reply.status === 400).length, 4);
    assert.equal((await post("verify-email", { email, code: latest(email) })).status, 429);
    await expire(email);
    await post("resend-code", { email });
    assert.equal((await post("verify-email", { email, code: latest(email) })).status, 200);
  });

  test("an expired code is refused", async () => {
    const user = newUser();
    await post("register", user);
    await expire(user.email);
    assert.equal((await post("verify-email", { email: user.email, code: latest(user.email) })).status, 400);
  });

  test("a new code only after the old one expires, three in a row, then 24 hours", async () => {
    const { email, ...rest } = newUser();
    await post("register", { email, ...rest });
    await post("resend-code", { email });
    assert.equal(sent(email), 1);

    await expire(email);
    await Promise.all([1, 2, 3, 4, 5].map(() => post("resend-code", { email })));
    assert.equal(sent(email), 2);
    assert.equal((await post("verify-email", { email, code: codes.get(email)![0] })).status, latest(email) === codes.get(email)![0] ? 200 : 400);

    await expire(email);
    const third = await post("resend-code", { email });
    assert.deepEqual(third.data.code, { expiresIn: 180, resendIn: 86400, sendsLeft: 0 });

    await change(email, "expires_at = now(), sent_at = now() - interval '23 hours 59 minutes'");
    await post("resend-code", { email });
    assert.equal(sent(email), 3);
    await change(email, "sent_at = now() - interval '24 hours'");
    assert.equal((await post("resend-code", { email })).data.code.sendsLeft, 2);
    assert.equal(sent(email), 4);
  });

  test("when the email cannot be sent, the account is kept and the try is not counted", async () => {
    const user = newUser();
    const errors = mock.method(console, "error", () => {});
    process.env.NODE_ENV = "production"; // without Gmail settings, sending fails
    const reply = await post("register", user);
    delete process.env.NODE_ENV;
    errors.mock.restore();
    assert.equal(reply.status, 201);
    assert.deepEqual(reply.data.code, { expiresIn: 0, resendIn: 0, sendsLeft: 3 });
    assert.equal((await post("resend-code", { email: user.email })).data.code.sendsLeft, 2);
  });

  test("sessions end on sign-out or when they expire, one device at a time", async () => {
    const user = await verified();
    const other = (await post("login", user)).session;
    assert.equal((await post("logout", {}, user.session)).status, 204);
    assert.equal(await me(user.session), 401);
    assert.equal(await me(other), 200);
    assert.equal(await me(`session=${"0".repeat(64)}`), 401);

    await db.query("UPDATE sessions SET expires_at = now() FROM users WHERE user_id = id AND email = $1", [user.email]);
    assert.equal(await me(other), 401);
  });

  test("resending never helps a confirmed or unknown email", async () => {
    const user = await verified();
    assert.equal((await post("resend-code", { email: user.email })).status, 404);
    assert.equal((await post("resend-code", { email: `none.${run}@example.com` })).status, 404);
    assert.equal(sent(user.email), 1);
  });
});
