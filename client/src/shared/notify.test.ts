import assert from "node:assert/strict";
import { test } from "node:test";
import { act, getNotices, notify } from "./notify";

test("shows three notices at most, each text once, and closes them by itself", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const texts = () => getNotices().map((notice) => notice.text);
  for (const text of ["a", "b", "b", "c", "d"]) notify(text);
  assert.deepEqual(texts(), ["b", "c", "d"]);
  notify("wrong", "error");
  t.mock.timers.tick(5000);
  assert.deepEqual(texts(), ["wrong"], "an error stays longer");
  t.mock.timers.tick(5000);
  assert.deepEqual(texts(), []);
});

test("says how an action went, with the reason of the server", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const answer = (response: Response | Error) => t.mock.method(globalThis, "fetch", async () => { if (response instanceof Error) throw response; return response; });
  answer(new Response(null, { status: 204 }));
  assert.equal(await act("/x", {}, "Saved."), true);
  answer(new Response('{"error":"Not now"}', { status: 409 }));
  assert.equal(await act("/x", {}, "Saved."), false);
  answer(new Error("offline"));
  await act("/x", {}, "Saved.");
  assert.deepEqual(getNotices().map(({ text, kind }) => [text, kind]), [["Saved.", "done"], ["Not now", "error"], ["We could not do that. Try again in a moment.", "error"]]);
  t.mock.timers.tick(10_000);
});
