/** What Gemini sees on one page. The numbers are 0 when the page has no questions with choices. */
export type PageInfo = { page: number; first: number; last: number; sets: { first: number; last: number }[] };

/** Splits the pages of a book into tests, from the first to the last question. Covers between tests are left out. */
export function splitTests(pages: PageInfo[], first = 101, last = 200): PageInfo[][] {
  const tests: PageInfo[][] = [];
  let inside = false;
  for (const page of pages) {
    // Questions outside a test mean that Gemini missed its first page. Without this the next tests would get a wrong number.
    if (page.first === first || (!inside && page.last > 0)) {
      tests.push([]);
      inside = true;
    }
    if (inside) tests.at(-1)!.push(page);
    if (page.last === last) inside = false;
  }
  return tests.filter((test) => test.length > 1); // an answer sheet prints all numbers on one page
}

/** Fills what Gemini missed in a Listening book: the three pages with photos before Part 2, and questions between two pages. */
export function fillListening(pages: PageInfo[]): PageInfo[] {
  return pages.map((page, index) => {
    const partTwo = pages.slice(index + 1, index + 4).findIndex(({ first }) => first === 7);
    if (partTwo >= 0 && !page.last) return { ...page, first: 5 - partTwo * 2, last: 6 - partTwo * 2 };
    const next = pages[index + 1]?.first ?? 0;
    return page.last && next > page.last + 1 ? { ...page, last: next - 1 } : page;
  });
}

/** A page without questions holds a text for the next page, even when Gemini did not see its heading. */
const isComplete = (pages: PageInfo[]) => {
  const promised = Math.max(0, ...pages.flatMap((page) => page.sets.map((set) => set.last)));
  return pages.at(-1)!.last > 0 && Math.max(...pages.map((page) => page.last)) >= promised;
};

/** Small groups of pages for one request each. A text and its questions always stay together. */
export function splitPages(test: PageInfo[]): PageInfo[][] {
  const groups: PageInfo[][] = [];
  for (const page of test) {
    const group = groups.at(-1);
    if (group && (group.length < 3 || !isComplete(group))) group.push(page);
    else groups.push([page]);
  }
  return groups;
}

/** The pages to show next to a question: its text, up to the page where it is printed. */
export function pagesOf(number: number, test: PageInfo[]): number[] {
  const printed = test.findIndex((page) => page.first <= number && number <= page.last);
  const text = test.findIndex((page) => page.sets.some((set) => set.first <= number && number <= set.last));
  if (printed < 0 && text < 0) return [];
  let start = text < 0 ? printed : text;
  while (start > 0 && !test[start - 1].last && !test[start - 1].sets.length) start--;
  return test.slice(start, Math.max(start, printed) + 1).map(({ page }) => page);
}
