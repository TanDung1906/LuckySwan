import { randomUUID } from "node:crypto";
import { mkdir, open, readdir, rename, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { storage } from "../../shared/storage.js";
import { latest, startJob, stopJob } from "./jobs.js";
import { type Book, readBook, readTest } from "./read-papers.js";

const busy = (res: Response) => void res.status(409).json({ error: "Another paper is being read. Wait for it to finish." });
const notFound = (res: Response) => void res.status(404).json({ error: "This paper is not here any more." });
/** An id from the address, or 0, which no row has. */
export const idOf = (req: Request) => (/^\d{1,9}$/.test(String(req.params.id)) ? Number(req.params.id) : 0);

export async function getPapers(_req: Request, res: Response) {
  const { rows: books } = await db.query(
    `SELECT id, name, state, progress,
       (SELECT coalesce(json_agg(json_build_object('id', tests.id, 'title', title, 'state', state, 'progress', progress,
          'problems', (SELECT count(*) FROM test_questions JOIN questions ON questions.id = question_id WHERE test_id = tests.id AND problems <> '{}')
        ) ORDER BY number), '[]') FROM tests WHERE book_id = books.id) AS tests
     FROM books ORDER BY id DESC`,
  );
  res.json(books);
}

/** What is being read now, for the note in the side menu. */
export const getJob = (_req: Request, res: Response) => void res.json(latest ?? { state: "none" });

function startBook(book: Book, userId: string) {
  return startJob("books", book.id, book.name, userId, (signal, report) => readBook(book, signal, report));
}

/** The files we use from the chosen folder, saved as reading.pdf and so on. explanation-3 is about Test 3 of Reading, script-3 about Test 3 of Listening, audio-3-32-34 is the sound of questions 32 to 34 in Test 3. The Listening ones wait for the Listening import. */
const isRole = (role: string) => /^(reading|reading-answers|listening|listening-answers|transcript|(explanation|script)-[1-9]\d?|audio-[1-9]\d?(-[1-9]\d{0,2}){1,2})$/.test(role);
const required = ["reading", "reading-answers"];
const isAudio = (role: string) => role.startsWith("audio-");
const fileOf = (folder: string, role: string) => join(storage, folder, isAudio(role) ? `audio/${role}.mp3` : `${role}.pdf`);
const startsRight = (role: string, start: Buffer) =>
  isAudio(role) ? start.subarray(0, 3).equals(Buffer.from("ID3")) || (start[0] === 0xff && start[1] >= 0xe0) : start.subarray(0, 5).equals(Buffer.from("%PDF-"));
const sizeOf = (path: string) => stat(path).then((file) => file.size, () => -1);

/** Saves the book and says which files the browser must send. Adding a book again continues an upload that broke off. */
export async function addBook(req: Request, res: Response) {
  const { certificateId, name, sizes } = req.body ?? {};
  const refuse = (error: string) => void res.status(400).json({ error });
  if (typeof name !== "string" || !name.trim() || name.length > 100 || name.includes("\0")) return refuse("Give the book a name.");
  const slug = name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replaceAll("đ", "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!slug) return refuse("Use letters or numbers in the name.");
  if (typeof sizes !== "object" || !sizes || !Object.entries(sizes).every(([role, size]) => isRole(role) && Number.isSafeInteger(size)) || !required.every((role) => role in sizes)) {
    return refuse("Choose the Reading book and its answers.");
  }
  const { rows } = await db.query<{ id: number; folder: string }>(
    `INSERT INTO books (certificate_id, name, folder, reading_file, key_file, state)
     SELECT id, $2, folder, 'reading.pdf', 'reading-answers.pdf', 'stopped' FROM certificates, concat(lower(name), '/', $3::text) AS folder
     WHERE id = $1 AND is_ready AND NOT EXISTS (SELECT FROM tests WHERE starts_with(reading_path, folder || '/'))
     ON CONFLICT (folder) DO UPDATE SET name = excluded.name
       WHERE books.state IN ('stopped', 'failed') AND NOT EXISTS (SELECT FROM tests WHERE book_id = books.id)
     RETURNING id, folder`,
    [Number.isInteger(certificateId) && Math.abs(certificateId) < 2 ** 31 ? certificateId : 0, name.trim(), slug],
  );
  if (!rows[0]) {
    res.status(409).json({ error: "This name is already used. Choose another name." });
    return;
  }
  const { id, folder } = rows[0];
  await mkdir(join(storage, folder, "audio"), { recursive: true });
  // shortcut: a file with the same size counts as the same file, compare hashes if that is ever wrong
  const needed: string[] = [];
  // A file for one test from an earlier try that is not in the folder now must not be used.
  for (const file of [...(await readdir(join(storage, folder))), ...(await readdir(join(storage, folder, "audio")))]) {
    const role = file.slice(0, -4);
    if (/^(explanation|script|audio)-/.test(role) && isRole(role) && !(role in sizes)) await rm(fileOf(folder, role));
  }
  for (const [role, size] of Object.entries(sizes)) if ((await sizeOf(fileOf(folder, role))) !== size) needed.push(role);
  res.json({ id, needed });
}

/** Saves one file of a book. The browser sends the plain file as the body. */
export async function receiveFile(req: Request, res: Response) {
  const role = String(req.params.role);
  const { rows } = await db.query<Book>("SELECT * FROM books WHERE id = $1 AND state IN ('stopped', 'failed') AND NOT EXISTS (SELECT FROM tests WHERE book_id = books.id)", [idOf(req)]);
  if (!rows[0] || !isRole(role)) return notFound(res);
  const path = fileOf(rows[0].folder, role);
  const part = `${path}.${randomUUID()}.part`;
  const target = await open(part, "w"); // opened first, so a file that is refused at once is really removed
  try {
    let size = 0;
    await pipeline(
      req,
      async function* (chunks: AsyncIterable<Buffer>) {
        for await (const chunk of chunks) {
          if (size === 0 && !startsRight(role, chunk)) throw new NotUsable(isAudio(role) ? "This file is not an MP3." : "This file is not a PDF.");
          size += chunk.length;
          if (size > 2 ** 30) throw new NotUsable("This file is larger than 1 GB.");
          yield chunk;
        }
      },
      target.createWriteStream(),
    );
    if (size === 0) throw new NotUsable("This file is empty.");
    // Pages and answers saved from an older file must not mix with the new one.
    if (required.includes(role)) for (const old of ["pages", "answers"]) await rm(join(storage, rows[0].folder, old), { recursive: true, force: true });
    await rename(part, path);
  } catch (error) {
    await target.close();
    await rm(part, { force: true });
    if (!(error instanceof NotUsable)) throw error;
    res.status(400).json({ error: error.message });
    return;
  }
  res.status(204).end();
}
class NotUsable extends Error {}

export async function continueBook(req: Request, res: Response) {
  const { rows } = await db.query<Book>("SELECT * FROM books WHERE id = $1 AND state IN ('stopped', 'failed')", [idOf(req)]);
  if (!rows[0]) return notFound(res);
  const files = [rows[0].reading_file, rows[0].key_file].map((file) => sizeOf(join(storage, rows[0].folder, file)));
  if ((await Promise.all(files)).includes(-1)) {
    res.status(409).json({ error: "Some files are missing. Choose the folder again with the same name." });
    return;
  }
  if (!startBook(rows[0], res.locals.userId)) return busy(res);
  await log(res.locals.userId, "Started reading a book", rows[0].name);
  res.status(204).end();
}

/** Removes a book with its questions and copied files. A book that learners used stays, because their results need it. */
export async function removeBook(req: Request, res: Response) {
  const client = await db.connect();
  let book: { name: string; folder: string } | undefined;
  try {
    await client.query("BEGIN");
    const { rows } = await client.query<{ name: string; folder: string; used: boolean }>(
      `SELECT name, folder, EXISTS (SELECT FROM tests JOIN attempts ON test_id = tests.id WHERE book_id = books.id)
          OR EXISTS (SELECT FROM tests JOIN test_questions ON test_id = tests.id JOIN answers USING (question_id) WHERE book_id = books.id) AS used
       FROM books WHERE id = $1 AND state <> 'working' AND NOT EXISTS (SELECT FROM tests WHERE book_id = books.id AND state = 'working') FOR UPDATE`,
      [idOf(req)],
    );
    book = rows[0];
    if (!book || rows[0].used) {
      await client.query("ROLLBACK");
      if (!book) return notFound(res);
      res.status(409).json({ error: "Learners have used this book. Take back its papers to hide them." });
      return;
    }
    const { rows: questions } = await client.query<{ question_id: string }>("SELECT question_id FROM test_questions JOIN tests ON tests.id = test_id WHERE book_id = $1", [idOf(req)]);
    await client.query("DELETE FROM books WHERE id = $1", [idOf(req)]); // its tests go with it
    const { rows: passages } = await client.query<{ passage_id: string | null }>("DELETE FROM questions WHERE id = ANY($1) RETURNING passage_id", [questions.map((row) => row.question_id)]);
    await client.query("DELETE FROM passages WHERE id = ANY($1)", [passages.map((row) => row.passage_id)]);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  await rm(join(storage, book.folder), { recursive: true, force: true });
  await log(res.locals.userId, "Removed a book", book.name, "warning");
  res.status(204).end();
}

export async function startTest(req: Request, res: Response) {
  const { rows } = await db.query<Book & { test_id: number; number: number; title: string }>(
    `SELECT books.*, tests.id AS test_id, number, title FROM tests JOIN books ON books.id = book_id
     WHERE tests.id = $1 AND tests.state IN ('waiting', 'stopped', 'failed')`,
    [idOf(req)],
  );
  const test = rows[0];
  if (!test) return notFound(res);
  const started = startJob("tests", test.test_id, test.title, res.locals.userId, (signal, report) => readTest(test, test.test_id, test.number, signal, report));
  if (!started) return busy(res);
  res.status(204).end();
}

export const stop = (table: "books" | "tests") => async (req: Request, res: Response) => {
  await stopJob(table, idOf(req));
  res.status(204).end();
};

/** One paper with all its questions, to check them. */
export async function getTest(req: Request, res: Response) {
  const { rows } = await db.query("SELECT id, title, state FROM tests WHERE id = $1 AND state IN ('review', 'published')", [idOf(req)]);
  if (!rows[0]) return notFound(res);
  const { rows: questions } = await db.query(
    `SELECT questions.id, position AS number, problems, explanation IS NOT NULL AS explained FROM test_questions JOIN questions ON questions.id = question_id WHERE test_id = $1 ORDER BY position`,
    [rows[0].id],
  );
  res.json({ ...rows[0], questions });
}

/** Publishing needs every question checked. Taking a paper back is always possible. */
export const setPublished = (published: boolean) => async (req: Request, res: Response) => {
  const { rows } = await db.query<{ title: string }>(
    published
      ? `UPDATE tests SET state = 'published' WHERE id = $1 AND state = 'review' AND NOT EXISTS
           (SELECT FROM test_questions JOIN questions ON questions.id = question_id WHERE test_id = tests.id AND problems <> '{}') RETURNING title`
      : "UPDATE tests SET state = 'review' WHERE id = $1 AND state = 'published' RETURNING title",
    [idOf(req)],
  );
  if (!rows[0]) {
    res.status(409).json({ error: published ? "Check the red questions first." : "This paper is not published." });
    return;
  }
  await db.query("UPDATE questions SET status = $2 FROM test_questions WHERE question_id = questions.id AND test_id = $1", [idOf(req), published ? "reviewed" : "draft"]);
  await log(res.locals.userId, published ? "Published a paper" : "Took back a paper", rows[0].title);
  res.status(204).end();
};
