import assert from "node:assert/strict";
import { test } from "node:test";
import { fillListening, type PageInfo, pagesOf, splitPages, splitTests } from "./outline.js";

const page = (page: number, first: number, last: number, ...sets: [number, number][]): PageInfo => ({
  page,
  first,
  last,
  sets: sets.map(([first, last]) => ({ first, last })),
});
// A short book: cover, two tests, a cover between them, and one text on a page before its questions.
const book = [
  page(1, 0, 0),
  page(2, 101, 130),
  page(3, 131, 134, [131, 134]),
  page(4, 0, 0, [196, 200]),
  page(5, 0, 0),
  page(6, 196, 200),
  page(7, 0, 0),
  page(8, 101, 130),
  page(9, 196, 200),
  page(10, 101, 200),
];

test("a test starts at question 101 and leaves out the covers", () => {
  assert.deepEqual(splitTests(book).map((pages) => pages.map(({ page }) => page)), [[2, 3, 4, 5, 6], [8, 9]]);
  assert.deepEqual(splitTests([page(1, 0, 0)]), []);
});

test("a text and its questions are never in two requests", () => {
  const [first] = splitTests(book);
  assert.deepEqual(splitPages(first).map((pages) => pages.map(({ page }) => page)), [[2, 3, 4, 5, 6]]);
});

test("a question shows the pages of its text and its own page", () => {
  const [first] = splitTests(book);
  assert.deepEqual(pagesOf(101, first), [2]);
  assert.deepEqual(pagesOf(198, first), [4, 5, 6]);
  assert.deepEqual(pagesOf(150, first), []);
});

test("keeps a text page that Gemini called empty", () => {
  const test = [page(41, 101, 130), page(47, 168, 171, [168, 171]), page(48, 0, 0), page(49, 172, 175, [172, 175]), page(51, 176, 180, [176, 180]), page(59, 196, 200), page(60, 0, 0)];
  const [pages] = splitTests(test);
  assert.equal(pages.at(-1)!.page, 59);
  assert.deepEqual(splitPages(pages).map((group) => group.map(({ page }) => page)), [[41, 47, 48, 49], [51, 59]]);
  assert.deepEqual(pagesOf(173, pages), [48, 49]);
});

test("a test without its first page keeps its place, so the next ones keep their number", () => {
  const pages = [page(1, 101, 130), page(2, 196, 200), page(3, 0, 0), page(4, 131, 134), page(5, 196, 200), page(6, 101, 130), page(7, 196, 200)];
  assert.deepEqual(splitTests(pages).map((pages) => pages[0].page), [1, 4, 6]);
});

test("fills the photo pages and questions that Gemini missed in Listening", () => {
  const numbers = (pages: PageInfo[]) => fillListening(pages).map(({ first, last }) => [first, last]);
  const missed = [page(1, 0, 0), page(2, 0, 0), page(3, 0, 0), page(4, 0, 0), page(5, 7, 31), page(6, 32, 42), page(7, 44, 100), page(8, 0, 0)];
  const full = [[0, 0], [1, 2], [3, 4], [5, 6], [7, 31], [32, 43], [44, 100], [0, 0]];
  assert.deepEqual(numbers(missed), full);
  assert.deepEqual(numbers(full.map(([first, last], index) => page(index, first, last))), full);
  assert.deepEqual(splitTests(fillListening(missed), 1, 100).map((pages) => pages[0].page), [2]);
});
