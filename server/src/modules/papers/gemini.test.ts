import assert from "node:assert/strict";
import { syncBuiltinESMExports } from "node:module";
import { test } from "node:test";
import { askGemini, dayLimit } from "./gemini.js";

test("a used-up day says when to continue, a used-up minute does not", () => {
  const now = new Date(2026, 11, 30, 21, 15).getTime();
  const limit = (quotaId: string) => ({ violations: [{ quotaId }] });
  assert.match(dayLimit([limit("GenerateRequestsPerDayPerProjectPerModel-FreeTier"), { retryDelay: "63900s" }], now)!, /after 31 Dec, 15:00\./);
  assert.match(dayLimit([limit("GenerateRequestsPerDayPerProjectPerModel-FreeTier")], now)!, /Continue tomorrow/);
  assert.equal(dayLimit([limit("GenerateRequestsPerMinutePerProjectPerModel-FreeTier"), { retryDelay: "20s" }], now), undefined);
  assert.equal(dayLimit(undefined, now), undefined);
});

test("a busy Gemini gets 12 tries, another problem after that ends the work", async (t) => {
  process.env.GEMINI_API_KEY ??= "test";
  t.mock.timers.enable({ apis: ["setTimeout"] });
  syncBuiltinESMExports(); // gives the clock of this test to gemini.ts too
  let asked = 0;
  let reply = () => new Response("{}", { status: 503 });
  t.mock.method(globalThis, "fetch", async () => (asked++, reply()));
  const ask = async () => {
    asked = 0;
    let ended = false;
    const work = askGemini([], "", {}, new AbortController().signal).finally(() => (ended = true));
    work.catch(() => {});
    for (let turn = 0; turn < 500 && !ended; turn++) {
      await new Promise(setImmediate);
      t.mock.timers.tick(60_000);
    }
    assert.ok(ended, "it never stopped asking");
    return work;
  };

  await assert.rejects(ask(), /busy right now/);
  assert.equal(asked, 12);

  reply = () => (asked <= 8 ? new Response("{}", { status: 503 }) : new Response("not JSON"));
  await assert.rejects(ask(), /did not give a full answer/);
  assert.equal(asked, 9);

  reply = () => (asked <= 9 ? new Response("{}", { status: 503 }) : Response.json({ candidates: [{ content: { parts: [{ text: '{"ok":true}' }] } }] }));
  assert.deepEqual(await ask(), { ok: true });
});

test("Gemini 3.1 goes on when the free requests of 3.5 are gone, and 3.5 comes back the next day", async (t) => {
  process.env.GEMINI_API_KEY ??= "test";
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const usedUp = new Set(["3.5"]);
  const asked: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string) => {
    const model = /gemini-(\d\.\d)/.exec(url)![1];
    asked.push(model);
    if (!usedUp.has(model)) return Response.json({ candidates: [{ content: { parts: [{ text: '{"ok":true}' }] } }] });
    return Response.json({ error: { details: [{ violations: [{ quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier" }] }, { retryDelay: "3600s" }] } }, { status: 429 });
  });
  const ask = () => askGemini([], "", {}, new AbortController().signal);

  assert.deepEqual(await ask(), { ok: true });
  await ask(); // it does not try 3.5 again today
  assert.deepEqual(asked.splice(0), ["3.5", "3.1", "3.1"]);

  usedUp.add("3.1");
  await assert.rejects(ask(), /Today's free Gemini requests are used up/);
  assert.deepEqual(asked.splice(0), ["3.1"]);

  usedUp.clear();
  t.mock.timers.tick(3_600_000);
  await ask();
  assert.deepEqual(asked, ["3.5"]);
});
