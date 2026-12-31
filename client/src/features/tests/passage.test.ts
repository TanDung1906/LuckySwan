import assert from "node:assert/strict";
import { test } from "node:test";
import { readBlocks, readPieces } from "./passage";

test("splits a passage into documents, tables and text", () => {
  const blocks = readBlocks("Order\n\n| Item | Price |\n| :--- | --- |\n| Tea | £1 |\n\n| Total | £1 |\n\n---\n\nTo: | Ann\n-- | --\nFrom: | Bo\n\nHome | About us\n* First");
  assert.deepEqual(blocks, [
    { type: "text", text: "Order" },
    { type: "table", head: ["Item", "Price"], rows: [["Tea", "£1"]] },
    { type: "table", head: null, rows: [["Total", "£1"]] },
    { type: "break" },
    { type: "table", head: ["To:", "Ann"], rows: [["From:", "Bo"]] },
    { type: "text", text: "Home | About us\n• First" },
  ]);
});

test("keeps empty cells in their place", () => {
  assert.deepEqual(readBlocks("| *E-mail* | |"), [{ type: "table", head: null, rows: [["*E-mail*", ""]] }]);
});

test("finds marks and gaps, and leaves footnote stars alone", () => {
  assert.deepEqual(readPieces("***Copy*** *E-mail* ____(131), it"), [
    { type: "bold", text: "Copy" }, { type: "text", text: " " }, { type: "italic", text: "E-mail" }, { type: "text", text: " " },
    { type: "gap", text: "131" }, { type: "text", text: ", it" },
  ]);
  for (const text of ["Mr. Buddy* and Max*", "*Out of stock until July 26", "— [1] —", "★★★☆☆"]) assert.deepEqual(readPieces(text), [{ type: "text", text }]);
});
