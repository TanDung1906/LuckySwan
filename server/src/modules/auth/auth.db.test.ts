// Needs a spare database: set TEST_DATABASE_URL and run the migrations on it. Skipped otherwise.
import assert from "node:assert/strict";
import { scryptSync } from "node:crypto";
import { after, describe, mock, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;

describe("accounts with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  delete process.env.GMAIL_USER; // codes go to console.log, never to a real inbox
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { sending } = await import("./verify-email.js");
  const { hashToken } = await import("../../shared/current-user.js");

  const run = Date.now();
  let count = 0;
  const codes = new Map<string, string[]>();
  const subjects: string[] = [];
  mock.method(console, "log", (text: string) => {
    const to = /Email to (\S+)\n(.*)/.exec(text);
    if (to) subjects.push(to.slice(1).join(" "));
    const found = /Email to (\S+)[^]*?(\d{6}) (?:is your code|là mã của bạn)/.exec(text);
    if (found) codes.set(found[1], [...(codes.get(found[1]) ?? []), found[2]]);
  });
  after(async () => {
    await db.query("DELETE FROM limits");
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@example.com`]);
    await db.end();
  });

  const newUser = () => ({ name: "Test", email: `u${++count}.${run}@example.com`, phone: "", password: "password1" });
  const newPhone = () => `0${String(run + ++count).slice(-9)}`;
  const latest = (email: string) => codes.get(email)!.at(-1)!;
  const sent = (email: string) => codes.get(email)?.length ?? 0;
  const wrong = (email: string) => (latest(email) === "000000" ? "000001" : "000000");

  async function post(path: string, body: unknown, cookie = "", ip = "") {
    const response = await fetch(`${url}/api/auth/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", cookie, ...(ip && { "x-forwarded-for": ip }) },
      body: JSON.stringify(body),
    });
    const text = await response.text();
    await Promise.all(sending);
    const session = response.headers.get("set-cookie")?.split(";")[0] ?? "";
    const maxAge = /Max-Age=(\d+)/.exec(response.headers.get("set-cookie") ?? "")?.[1];
    return { status: response.status, data: text.startsWith("{") ? JSON.parse(text) : undefined, session, maxAge };
  }
  const me = async (cookie: string) => (await fetch(`${url}/api/auth/me`, { headers: { cookie } })).status;
  const change = (email: string, set: string) =>
    db.query(`UPDATE email_codes SET ${set} FROM users WHERE user_id = id AND email = $1`, [email]);
  const endLimits = (...keys: string[]) => db.query("UPDATE limits SET ends_at = now() WHERE key = ANY($1)", [keys.map(hashToken)]);
  const expire = (email: string) => Promise.all([change(email, "expires_at = now()"), endLimits(`code signup ${email}`, `code reset ${email}`)]);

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

  test("the language comes with the sign-up, and can change later", async () => {
    const user = { ...newUser(), language: "en" };
    await post("register", user);
    const { session } = await post("verify-email", { email: user.email, code: latest(user.email) });
    const language = async () => (await (await fetch(`${url}/api/auth/me`, { headers: { cookie: session } })).json()).language;
    assert.equal(await language(), "en");
    assert.equal((await post("language", { language: "vi" }, session)).status, 204);
    assert.equal((await post("language", { language: "fr" }, session)).status, 400);
    assert.equal((await post("language", { language: "en" })).status, 401);
    assert.equal(await language(), "vi");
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
    assert.deepEqual(replies.map((reply) => reply.status).sort(), [201, 201, 201, 201, 201]);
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
    const { resendIn, ...rest3 } = third.data.code;
    assert.deepEqual(rest3, { expiresIn: 180, sendsLeft: 0 });
    assert.ok(resendIn > 86300 && resendIn <= 86400);

    await expire(email);
    await post("resend-code", { email });
    assert.equal(sent(email), 3);
    await endLimits(`codes signup ${email} 127.0.0.1`, `codes signup ${email}`);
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
    assert.deepEqual(reply.data.code, { expiresIn: 180, resendIn: 180, sendsLeft: 2 }, "the answer does not wait for the email");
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

  test("a session lasts 30 days only when the user asks to stay signed in", async () => {
    const user = await verified();
    const daysLeft = async () => {
      const { rows } = await db.query(
        `SELECT round(extract(epoch FROM max(expires_at) - now()) / 86400)::int AS days
         FROM sessions JOIN users ON user_id = id WHERE email = $1`,
        [user.email],
      );
      return rows[0].days;
    };
    assert.equal((await post("login", user)).maxAge, undefined); // the browser drops it when it closes
    assert.equal((await post("login", { ...user, remember: "yes" })).maxAge, undefined);
    assert.equal(await daysLeft(), 1);
    assert.equal((await post("login", { ...user, remember: true })).maxAge, String(30 * 86400));
    assert.equal(await daysLeft(), 30);

    const late = newUser();
    await post("register", late);
    const reply = await post("verify-email", { email: late.email, code: latest(late.email), remember: true });
    assert.equal(reply.maxAge, String(30 * 86400));
  });

  test("a password saved the old way still signs in, and is saved the new way after that", async () => {
    const { email, password } = await verified();
    const old = `${"07".repeat(16)}:${scryptSync(password, Buffer.alloc(16, 7), 64, { N: 16384, r: 8, p: 5 }).toString("hex")}`;
    const saved = async () => (await db.query("SELECT password_hash FROM users WHERE email = $1", [email])).rows[0].password_hash as string;
    await db.query("UPDATE users SET password_hash = $2 WHERE email = $1", [email, old]);
    assert.equal((await post("login", { email, password: "wrong password" })).status, 401);
    assert.equal(await saved(), old);
    assert.equal((await post("login", { email, password })).status, 200);
    assert.ok((await saved()).startsWith("$argon2id$"));
    assert.equal((await post("login", { email, password })).status, 200);
  });

  test("a new password needs the emailed code, and signs out every device", async () => {
    const user = await verified();
    const { email } = user;
    assert.equal((await post("forgot-password", { email })).status, 200);
    assert.equal(sent(email), 2);
    const code = latest(email);
    assert.equal(await me(user.session), 200); // asking for a code changes nothing yet

    assert.equal((await post("reset-password", { email, code: wrong(email), password: "new password" })).status, 400);
    const short = await post("reset-password", { email, code, password: "short" });
    assert.deepEqual([short.status, short.data.field], [400, "password"]);
    const { rows } = await db.query("SELECT attempts FROM email_codes JOIN users ON user_id = id WHERE email = $1", [email]);
    assert.equal(rows[0].attempts, 1); // the short password did not use up a try

    const replies = await Promise.all([1, 2, 3].map(() => post("reset-password", { email, code, password: "new password" })));
    assert.deepEqual(replies.map((reply) => reply.status).sort(), [200, 400, 400]);
    assert.equal(await me(user.session), 401);
    assert.equal(await me(replies.find((reply) => reply.status === 200)!.session), 200);
    assert.equal((await post("login", user)).status, 401);
    assert.equal((await post("login", { email, password: "new password" })).status, 200);
  });

  test("codes for a new password follow the same limits", async () => {
    const { email } = await verified();
    await post("forgot-password", { email });
    await post("forgot-password", { email });
    assert.equal(sent(email), 2); // still waiting for the first to expire
    await expire(email);
    assert.equal((await post("reset-password", { email, code: latest(email), password: "new password" })).status, 400);
    await post("forgot-password", { email });
    await expire(email);
    assert.equal((await post("forgot-password", { email })).data.code.sendsLeft, 0);
    await expire(email);
    await post("forgot-password", { email });
    assert.equal(sent(email), 4);
    await change(email, "expires_at = now() + interval '1 minute'");
    for (let i = 0; i < 5; i++) await post("reset-password", { email, code: wrong(email), password: "new password" });
    assert.equal((await post("reset-password", { email, code: latest(email), password: "new password" })).status, 429);
  });

  test("a new password also confirms the email, and only the owner's account changes", async () => {
    const [user, other] = [newUser(), await verified()];
    await post("register", user);
    await expire(user.email);
    await post("forgot-password", { email: user.email });
    const reset = { email: other.email, code: latest(user.email), password: "new password" };
    assert.equal((await post("reset-password", reset)).status, 400);
    assert.equal((await post("reset-password", { ...reset, email: user.email })).status, 200);
    assert.equal((await post("login", { email: user.email, password: "new password" })).status, 200);
    assert.equal((await post("login", other)).status, 200);
    assert.equal((await post("forgot-password", { email: "not an email" })).status, 400);
  });

  test("five wrong passwords close the sign-in there, not for the owner somewhere else", async () => {
    const user = await verified();
    const bad = { email: user.email, password: "wrong password" };
    const replies = await Promise.all(Array.from({ length: 12 }, () => post("login", bad, "", "198.51.100.1")));
    assert.equal(replies.filter((reply) => reply.status === 401).length, 5);
    const closed = await post("login", user, "", "198.51.100.1"); // the right password does not help now
    assert.equal(closed.status, 429);
    assert.ok(closed.data.wait > 850 && closed.data.wait <= 900);
    assert.equal((await post("login", user, "", "198.51.100.2")).status, 200);

    await endLimits(`login ${user.email} 198.51.100.1`);
    assert.equal((await post("login", user, "", "198.51.100.1")).status, 200);
    for (let i = 0; i < 12; i++) assert.equal((await post("login", i % 5 === 4 ? user : bad)).status, i % 5 === 4 ? 200 : 401); // a right one starts again
  });

  test("an unknown email is limited the same way, and one place cannot try many accounts", async () => {
    const tryOne = (n: number, ip: string) => post("login", { email: `none${n}.${run}@example.com`, password: "password1" }, "", ip);
    for (let i = 0; i < 5; i++) assert.equal((await tryOne(0, "198.51.100.3")).status, 401);
    assert.equal((await tryOne(0, "198.51.100.3")).status, 429);
    const replies = await Promise.all(Array.from({ length: 60 }, (_, n) => tryOne(n, `2001:db8::${n + 1}`))); // one IPv6 network
    assert.equal(replies.filter((reply) => reply.status === 401).length, 50);
    assert.equal((await tryOne(1, "2001:db8:0:1::1")).status, 401);
  });

  test("a new password opens the sign-in again", async () => {
    const { email } = await verified();
    for (let i = 0; i < 6; i++) await post("login", { email, password: "wrong password" });
    await post("forgot-password", { email });
    assert.equal((await post("reset-password", { email, code: latest(email), password: "new password" })).status, 200);
    assert.equal((await post("login", { email, password: "new password" })).status, 200);
  });

  test("a stranger cannot use up the owner's codes or tries", async () => {
    const { email } = await verified();
    const stranger = "198.51.100.4";
    for (let i = 0; i < 4; i++) {
      await expire(email);
      await post("forgot-password", { email }, "", stranger);
    }
    assert.equal(sent(email), 4); // one from signing up, three for the stranger
    await change(email, "expires_at = now() + interval '1 minute'");
    for (let i = 0; i < 5; i++) await post("reset-password", { email, code: wrong(email), password: "new password" }, "", stranger);
    assert.equal((await post("reset-password", { email, code: latest(email), password: "new password" }, "", stranger)).status, 429);

    await expire(email);
    const reply = await post("forgot-password", { email });
    assert.deepEqual(reply.data.code, { expiresIn: 180, resendIn: 180, sendsLeft: 2 });
    assert.equal((await post("reset-password", { email, code: latest(email), password: "new password" })).status, 200);
  });

  test("every answer is the same for an email with and without an account", async () => {
    const [owner, blocked] = [await verified(), await verified()];
    await db.query("UPDATE users SET blocked_at = now() WHERE email = $1", [blocked.email]);
    const answers = async (email: string, ip: string) => {
      const replies: Awaited<ReturnType<typeof post>>[] = [];
      const ask = async (path: string, body = {}) => replies.push(await post(path, { email, ...body }, "", ip));
      for (let round = 0; round < 4; round++) {
        await ask("forgot-password");
        await ask("forgot-password");
        for (let i = 0; i < 6; i++) await ask(i % 2 ? "verify-email" : "reset-password", { code: "12345" + i, password: "new password" });
        await ask("resend-code");
        await ask("login", { password: "wrong password" });
        await expire(email);
      }
      // Seconds may pass between two answers, so the waits are rounded.
      return replies.map(({ status, data }) => [status, JSON.stringify(data).replace(/"(expiresIn|resendIn|wait)":(\d+)/g, (_, key, n) => `${key} ${Math.round(Number(n) / 60)}`)]);
    };
    const unknown = await answers(`none.${run}@example.com`, "198.51.100.10");
    assert.ok(unknown.some(([status]) => status === 429));
    assert.deepEqual(await answers(owner.email, "198.51.100.11"), unknown);
    assert.deepEqual(await answers(blocked.email, "198.51.100.12"), unknown);

    await endLimits(`code signup ${owner.email}`, `codes signup ${owner.email}`);
    subjects.length = 0;
    const [taken, fresh] = [await post("register", { ...newUser(), email: owner.email }), await post("register", newUser())];
    assert.deepEqual([taken.status, taken.data], [fresh.status, fresh.data]);
    assert.equal(subjects[0], `${owner.email} Bạn đã có tài khoản LuckySwan`);
    assert.equal((await post("login", owner)).status, 200, "the owner's password did not change");
    assert.equal((await post("register", { ...newUser(), email: owner.email, phone: owner.phone })).status, 409, "the phone answer does not depend on the email");
    assert.equal((await post("register", { ...newUser(), phone: owner.phone })).status, 409);
  });

  test("a stranger who signs up first with someone's email cannot get in later", async () => {
    const stranger = newUser();
    await post("register", stranger);
    const owner = { ...stranger, password: "the owner's own" };
    assert.equal((await post("register", owner)).status, 201);
    assert.equal((await post("verify-email", { email: owner.email, code: latest(owner.email) })).status, 200);
    assert.equal((await post("login", stranger)).status, 401);

    const twice = newUser();
    await post("register", twice);
    await post("register", twice);
    await post("verify-email", { email: twice.email, code: latest(twice.email) });
    assert.equal((await post("login", twice)).status, 200, "the same password again is fine");
  });
});
