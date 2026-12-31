import { fork } from "node:child_process";
import { mkdir, readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { storage } from "../../shared/storage.js";
import { type Checked, checkReading, hasEverything, parseKey, type ReadGroup, toKeyBox } from "./compare.js";
import { compareWithFile, explainPrompt, type Explained, pagesAbout } from "./explanations.js";
import { askGemini } from "./gemini.js";
import { fillListening, type PageInfo, pagesOf, splitPages, splitTests } from "./outline.js";

export type Report = (progress: string) => Promise<void>;
export type Book = { id: number; name: string; folder: string; reading_file: string; key_file: string };

export type Section = "reading" | "listening";

export const text = { type: "STRING" };
export const number = { type: "INTEGER" };
export const list = (items: object) => ({ type: "ARRAY", items });
export const object = (properties: Record<string, object>) => ({ type: "OBJECT", properties, required: Object.keys(properties) });

/** The path of a drawn page inside storage/. */
export const scanOf = (folder: string, section: Section, page: number) => `${folder}/pages/${section}/${String(page).padStart(4, "0")}.jpg`;

/** Progress always ends like this. The admin pages draw a bar from it. */
export const percent = (done: number, total: number) => `${Math.floor((done / total) * 100)}%`;

/** Asks once and keeps the answer in a file, so work that stops can continue without asking again. */
export async function once<T>(folder: string, name: string, ask: () => Promise<T>): Promise<T> {
  const path = join(storage, folder, "answers", `${name}.json`);
  const saved = await readFile(path, "utf8").catch(() => undefined);
  if (saved) return JSON.parse(saved);
  const answer = await ask();
  await mkdir(join(storage, folder, "answers"), { recursive: true });
  await writeFile(`${path}.part`, JSON.stringify(answer));
  await rename(`${path}.part`, path);
  return answer;
}

/** Four requests at a time stays under the free limit per minute. */
export async function inParallel<T, R>(items: T[], work: (item: T, index: number) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (next < items.length) {
        const index = next++;
        try {
          results[index] = await work(items[index], index);
        } catch (error) {
          next = items.length; // the others stop too
          throw error;
        }
      }
    }),
  );
  return results;
}

/** Works on a PDF or its pages in its own process. */
export function openPdf(script: "render-pages.ts" | "page-texts.ts" | "cut-pictures.ts", args: string[], signal: AbortSignal, onPage: (done: number, total: number) => void = () => {}) {
  return new Promise<void>((resolve, reject) => {
    const child = fork(fileURLToPath(new URL(script, import.meta.url)), args, { signal, stdio: ["ignore", "ignore", "pipe", "ipc"] });
    child.stderr?.resume();
    child.on("message", ({ done, total }: { done: number; total: number }) => onPage(done, total));
    child.on("error", reject);
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`Could not open ${args[0].split(/[\\/]/).at(-1)}. Is it a PDF without a password?`))));
  });
}

const outlinePrompt = `These are scanned pages of a TOEIC Reading book. Describe every page, in order. For each page give:
page: the number of its image, from the label "Image 21:" before it. Never use the page number that is printed in the book.
first and last: the lowest and highest number of the questions whose answer choices (A) to (D) are printed on this page. Use 0 for both when there are none.
sets: every heading on this page like "Questions 131-134 refer to the following...", with its first and last number. Use an empty list when there are none.
Do not count questions that are only mentioned.`;
const listeningOutlinePrompt = `These are scanned pages of a TOEIC Listening book. Describe every page, in order. For each page give:
page: the number of its image, from the label "Image 21:" before it. Never use the page number that is printed in the book.
first and last: the lowest and highest question number (1 to 100) printed on this page next to a photo, a question or "Mark your answer on your answer sheet". Use 0 for both when there are none.
The example photo in the directions has no number. Page numbers and test numbers do not count.`;
const listeningOutlineSchema = list(object({ page: number, first: number, last: number }));

const outlineSchema = list(object({ page: number, first: number, last: number, sets: list(object({ first: number, last: number })) }));

const keyPrompt = `This is one page of an answer key, whole or as two halves that overlap. It has tables named TEST 1, TEST 2 and so on. Copy every answer.
Give one item per table: test is its number, and answers is a text like "101B 102A 103D" with every question number and letter in the table. Look at each letter with care: B, C and D are easy to mix up. Use an empty list when the page has no tables.`;
const keySchema = list(object({ test: number, answers: text }));

const boxPrompt = `This page is an answer key with tables named TEST 1, TEST 2 and so on. Find every table.
Give one item per table: test is its number. top, left, bottom and right are the edges of the whole table with its title, from 0 to 1000.`;
const boxSchema = list(object({ test: number, top: number, left: number, bottom: number, right: number }));
type Box = { test: number; top: number; left: number; bottom: number; right: number };

const sections = {
  reading: { name: "Reading", first: 101, last: 200, prompt: outlinePrompt, schema: outlineSchema },
  listening: { name: "Listening", first: 1, last: 100, prompt: listeningOutlinePrompt, schema: listeningOutlineSchema },
};
export type Outline = { number: number; pages: PageInfo[]; key: [number, string][] };

export async function outlineOf(folder: string, section: Section, testNumber: number): Promise<Outline> {
  const tests: Outline[] = JSON.parse(await readFile(join(storage, folder, `${section}-tests.json`), "utf8"));
  const test = tests.find((one) => one.number === testNumber);
  if (!test) throw new Error("This test is not in the book any more.");
  return test;
}

/** Reads the Reading book, and the Listening book when it came with its answers. */
export async function readBook(book: Book, signal: AbortSignal, report: Report) {
  await readSection(book, "reading", book.reading_file, book.key_file, signal, report);
  const listening = ["listening.pdf", "listening-answers.pdf"] as const;
  const has = await Promise.all(listening.map((file) => stat(join(storage, book.folder, file)).then(() => true, () => false)));
  if (has.every(Boolean)) await readSection(book, "listening", ...listening, signal, report);
  signal.throwIfAborted();
  await db.query("UPDATE books SET state = 'ready', progress = '' WHERE id = $1", [book.id]);
}

/** Draws the pages, finds where each test starts, and reads the answer key. */
async function readSection(book: Book, section: Section, file: string, keyFile: string, signal: AbortSignal, reportStep: Report) {
  const { folder } = book;
  const { name, first, last, prompt, schema } = sections[section];
  const report = (step: string) => reportStep(`${name}, ${step}`);
  const keyFolder = join(storage, folder, "pages", `${section}-key`);
  let saidAt = 0;
  await openPdf("render-pages.ts", [join(storage, folder, file), join(storage, folder, "pages", section)], signal, (done, total) => {
    if (Date.now() - saidAt < 1000 && done < total) return;
    saidAt = Date.now();
    report(`step 1 of 3: opening the pages, ${percent(done, total)}`).catch(() => {});
  });
  await openPdf("render-pages.ts", [join(storage, folder, keyFile), keyFolder, "halves"], signal);

  const total = (await readdir(join(storage, folder, "pages", section))).filter((name) => name.endsWith(".jpg")).length;
  const batches = Array.from({ length: Math.ceil(total / 20) }, (_, batch) =>
    Array.from({ length: Math.min(20, total - batch * 20) }, (_, index) => batch * 20 + index + 1),
  );
  let found = 0;
  const outline = await inParallel(batches, async (pages) => {
    const infos = await once(folder, `${section}-outline-${pages[0]}`, async () => {
      const answer = await askGemini<PageInfo[]>(pages.map((page) => ({ name: `Image ${page}`, path: join(storage, scanOf(folder, section, page)) })), prompt, schema, signal, (answer) =>
        pages.every((page) => answer.some((info) => info.page === page)),
      );
      return pages.map((page) => {
        const info = answer.find((one) => one.page === page)!;
        return { ...info, sets: info.sets ?? [] };
      });
    });
    await report(`step 2 of 3: finding the tests, ${percent((found += pages.length), total)}`);
    return infos;
  });
  const tests = splitTests(section === "listening" ? fillListening(outline.flat()) : outline.flat(), first, last);
  if (!tests.length) throw new Error(`There is no TOEIC ${name} test in ${file}. Question ${first} is on no page.`);

  await report("step 3 of 3: reading the answer key, 0%");
  let looked = 0;
  const keyPages = (await readdir(keyFolder)).filter((name) => /^\d+\.jpg$/.test(name)).map((name) => name.slice(0, -4)).sort();
  // The second reading sees each half enlarged. Two looks at the same picture make the same mistakes.
  const looks = keyPages.flatMap((name) => [[name], [`${name}-left`, `${name}-right`]]);
  const keys = await inParallel(looks, async (names) => {
    const answers = await once(folder, `${section}-key-${names.join("+")}`, () =>
      askGemini<{ test: number; answers: string }[]>(names.map((name) => ({ name, path: join(keyFolder, `${name}.jpg`) })), keyPrompt, keySchema, signal),
    );
    await report(`step 3 of 3: reading the answer key, ${percent(++looked, looks.length)}`);
    return answers;
  });
  const keyOf = (test: number, reading: number) => keys.filter((_, index) => index % 2 === reading).flat().filter((part) => part.test === test).map((part) => part.answers).join(" ");
  const saved = tests.map((pages, index) => ({ number: index + 1, pages, key: [...parseKey(keyOf(index + 1, 0), keyOf(index + 1, 1))] }));
  await writeFile(join(storage, folder, `${section}-tests.json`), JSON.stringify(saved));

  // Where each table is, so the admin sees the real key next to a question.
  // A cover can name the tests too, but it has no answers.
  const testsOn = keyPages.map((_, index) => keys[index * 2].filter((part) => /\d\W*[A-D]/.test(part.answers)).map((part) => part.test));
  const withTables = keyPages.filter((_, index) => testsOn[index].length);
  const boxes = await inParallel(withTables, (name) =>
    once(folder, `${section}-key-boxes-${name}`, () => askGemini<Box[]>([{ name: "Page", path: join(keyFolder, `${name}.jpg`) }], boxPrompt, boxSchema, signal)),
  );
  const scans = saved.map((test) => {
    const page = keyPages.find((_, index) => testsOn[index].includes(test.number));
    const box = page && boxes[withTables.indexOf(page)].find((one) => one.test === test.number);
    return {
      number: test.number,
      path: page ? `${folder}/pages/${section}-key/${page}.jpg` : null,
      box: box && toKeyBox(box),
    };
  });

  await db.query(
    `INSERT INTO tests (certificate_id, title, book_id, number, section, state, key_path, key_box)
     SELECT certificate_id, concat(name, ' Test ', number, ' ', $4::text), id, number, $3, 'waiting', path, box
     FROM books, jsonb_to_recordset($2) AS scan (number int, path text, box int[]) WHERE id = $1 ORDER BY number
     ON CONFLICT (book_id, number, section) DO UPDATE SET key_path = excluded.key_path, key_box = excluded.key_box`,
    [book.id, JSON.stringify(scans), section, name],
  );
}

const readPrompt = `These are scanned pages of a TOEIC Reading test. Copy the questions into JSON.
Copy every word exactly as printed. Never correct, shorten or guess text.
Make one group for each set of questions that shares texts ("Questions 131-134 refer to..."). Each Part 5 question (101 to 130) is its own group with no passages. Every group from question 131 on has its full texts in passages.
Write a blank as "____". In Part 6 passages write the blank with its number, like "____(131)", and leave the question prompt empty.
Keep the marks [1] [2] [3] [4]. Keep line breaks between paragraphs. Write tables and forms as Markdown tables.
Write the stars of a rating as symbols, ★ for a full star and ☆ for an empty one, like "★★★☆☆". Count them with care.
Two or three texts in one set are separate passages. Questions are in two columns: read the left column first.
Leave out directions, the line "Questions ... refer to", page numbers and "GO ON TO THE NEXT PAGE".
a, b, c and d are the choices without their letters.`;
const readSchema = list(
  object({
    passages: list(text),
    questions: list(object({ number, prompt: text, a: text, b: text, c: text, d: text })),
  }),
);

/** Reads one test twice, compares, adds the explanations, and saves its 100 questions as drafts. */
export async function readTest(book: Book, testId: number, testNumber: number, signal: AbortSignal, report: Report) {
  const { folder } = book;
  const test = await outlineOf(folder, "reading", testNumber);

  const explanationFile = join(storage, folder, `explanation-${testNumber}.pdf`);
  const hasFile = await stat(explanationFile).then(() => true, () => false);
  const step = hasFile ? "Step 1 of 2: copying" : "Copying";
  const groups = splitPages(test.pages);
  const requests = groups.flatMap((pages) => [1, 2].map((reading) => ({ pages, reading })));
  let done = 0;
  const read = await inParallel(requests, async ({ pages, reading }) => {
    const answer = await once(folder, `read-${pages[0].page}-${reading}`, () => {
      let asked = 0; // after 3 times keep what there is, the report shows the admin what is missing
      return askGemini<ReadGroup[]>(pages.map(({ page }) => ({ name: `Image ${page}`, path: join(storage, scanOf(folder, "reading", page)) })), readPrompt, readSchema, signal, (groups) => {
        asked++;
        return asked === 3 || hasEverything(groups, pages);
      });
    });
    await report(`${step} the questions, ${percent(++done, requests.length)}`);
    return answer;
  });
  const reading = (which: number) => read.filter((_, index) => index % 2 === which).flat();
  signal.throwIfAborted();
  const questions = checkReading(reading(0), reading(1), new Map(test.key));
  const explained = hasFile ? await explain(folder, testNumber, explanationFile, questions, signal, report) : new Map<number, Explained>();
  signal.throwIfAborted();
  const compared = questions.map((question) => compareWithFile(question, explained.get(question.number)?.answer ?? ""));
  await saveQuestions(
    book,
    testId,
    compared.map(({ passage, ...question }) => ({
      ...question,
      part: question.number <= 130 ? "Part 5" : question.number <= 146 ? "Part 6" : "Part 7",
      explanation: explained.get(question.number)?.explanation ?? "",
      scans: pagesOf(question.number, test.pages).map((page) => scanOf(folder, "reading", page)),
      passage: passage ? { key: passage, content: passage } : undefined,
    })),
  );
}

export const letter = { type: "STRING", enum: ["A", "B", "C", "D", "none"] };
const explainSchema = list(object({ number, answer: letter, explanation: text }));

/** Turns the explanation file of one test into short explanations, ten questions at a time. */
async function explain(folder: string, testNumber: number, file: string, questions: Checked[], signal: AbortSignal, report: Report): Promise<Map<number, Explained>> {
  const textsFile = join(storage, folder, "pages", `explanation-${testNumber}.json`);
  await openPdf("page-texts.ts", [file, textsFile], signal);
  const texts: string[] = JSON.parse(await readFile(textsFile, "utf8"));
  // shortcut: a scanned file has no text and is skipped, send its pages as pictures if such a book comes
  if (!texts.some((page) => /\d{3}/.test(page))) {
    await log(null, "Explanations skipped", `The explanation file of Test ${testNumber} is a scan without text.`, "warning");
    return new Map();
  }
  await report("Step 2 of 2: writing the explanations, 0%");
  let done = 0;
  const tens = Array.from({ length: 10 }, (_, index) => questions.slice(index * 10, index * 10 + 10));
  const answers = await inParallel(tens, async (ten) => {
    const [first, last] = [ten[0].number, ten.at(-1)!.number];
    const material = pagesAbout(texts, first, last).join("\n");
    const about = ten.map(({ number, prompt, choices, correct, passage }, index) => ({
      number, prompt, choices: choices.map((choice, at) => `${"ABCD"[at]}. ${choice}`), officialKey: correct ?? "not known",
      text: passage && passage === ten[index - 1]?.passage ? "the same as the question before" : passage,
    }));
    const answer = await once(folder, `explain-${testNumber}-${first}`, () => {
      let asked = 0; // after 3 times keep what there is, an explanation is not needed to publish
      return askGemini<Explained[]>([], explainPrompt(material, about), explainSchema, signal, (found) => {
        asked++;
        return asked === 3 || ten.every(({ number }) => found.some((one) => one.number === number && one.explanation.trim()));
      });
    });
    await report(`Step 2 of 2: writing the explanations, ${percent(++done, tens.length)}`);
    return answer;
  });
  return new Map(answers.flat().map((one) => [one.number, one]));
}

export type NewQuestion = Omit<Checked, "passage"> & {
  part: string;
  explanation: string;
  scans: string[];
  /** Questions with the same key share one passage. */
  passage?: { key: string; content?: string; audio?: string; image?: { path: string; scan: string; box: number[] } };
};

export async function saveQuestions(book: Book, testId: number, questions: NewQuestion[]) {
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const passages = new Map<string, string>();
    for (const { number, part, prompt, choices, correct, passage, problems, explanation, scans } of questions) {
      if (passage && !passages.has(passage.key)) {
        const { rows } = await client.query<{ id: string }>(
          "INSERT INTO passages (content, audio_path, image_path, image_scan, image_box) VALUES ($1, $2, $3, $4, $5) RETURNING id",
          [passage.content || null, passage.audio, passage.image?.path, passage.image?.scan, passage.image?.box],
        );
        passages.set(passage.key, rows[0].id);
      }
      await client.query(
        `WITH question AS (
           INSERT INTO questions (part_id, passage_id, prompt, source, scan_paths, problems, explanation)
           SELECT parts.id, $1, $2, $3, $4, $5, $12 FROM parts JOIN books USING (certificate_id) WHERE books.id = $6 AND parts.name = $7 RETURNING id
         ), choices AS (
           INSERT INTO options (question_id, label, content, is_correct)
           SELECT question.id, chr(64 + at::int), content, coalesce(chr(64 + at::int) = $9, false) FROM question, unnest($8::text[]) WITH ORDINALITY AS choice (content, at)
         )
         INSERT INTO test_questions (test_id, question_id, position) SELECT $10, id, $11 FROM question`,
        [passage && passages.get(passage.key), prompt || null, book.name, scans, problems, book.id, part, choices, correct, testId, number, explanation.trim() || null],
      );
    }
    await client.query("UPDATE tests SET state = 'review', progress = '' WHERE id = $1", [testId]);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
