import assert from "node:assert/strict";
import { test } from "node:test";
import { choosePractice, type Kind } from "./choose.js";

const many = (kind: Kind, total: number, from: number, passageId: string | null = null) => Array.from({ length: total }, (_, index) => ({ id: String(from + index), kind, passageId }));
const kinds = (rows: { kind: Kind }[]) => rows.map((row) => row.kind[0]).join("");

test("mixes the kinds, from choosing to writing", () => {
  assert.equal(kinds(choosePractice([...many("write", 9, 1), ...many("fill", 9, 20), ...many("choice", 20, 40)])), "cccccfffww");
  assert.equal(kinds(choosePractice(many("choice", 20, 1))), "cccccccccc");
  assert.equal(kinds(choosePractice([...many("choice", 4, 1), ...many("fill", 9, 20)])), "ccccffffff");
  assert.equal(kinds(choosePractice([...many("write", 9, 1), ...many("fill", 9, 20), ...many("choice", 20, 40)], 5)), "ccffw");
});

test("keeps the questions about one text together and in order", () => {
  const texts = [1, 2, 3, 4].flatMap((text) => many("choice", 4, text * 10, String(text)).reverse());
  assert.deepEqual(choosePractice(texts).map((row) => row.id), ["10", "11", "12", "13", "20", "21", "22", "23"]);
  assert.equal(choosePractice(many("choice", 12, 1, "1")).length, 12);
});
