import assert from "node:assert/strict";
import { test } from "node:test";
import { getLanguage, setLanguage, t, tName } from "./language";
import { vi } from "./vi";

test("shows Vietnamese first, and English after a change", () => {
  assert.equal(getLanguage(), "vi");
  assert.equal(t("Word {n} of {all}", { n: 2, all: 12 }), "Từ 2/12");
  assert.deepEqual([tName("Contracts"), tName("However, therefore")], ["Hợp đồng", "However, therefore"]);
  setLanguage("en");
  assert.equal(t("Word {n} of {all}", { n: 2, all: 12 }), "Word 2 of 12");
  assert.equal(tName("Contracts"), "Contracts");
  setLanguage("vi");
});

test("every translation keeps the same {names}", () => {
  const holes = (text: string) => [...text.matchAll(/\{\w+\}/g)].map(([hole]) => hole).sort();
  for (const [english, vietnamese] of Object.entries(vi)) assert.deepEqual(holes(vietnamese), holes(english), english);
});
