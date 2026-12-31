// npm run import-book starter "Starter TOEIC"
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { db } from "../../database/pool.js";
import { storage } from "../../shared/storage.js";
import { checkBook } from "./book-file.js";
import { saveBook } from "./save-book.js";

const [folder, book] = process.argv.slice(2);
try {
  if (!/^[\w-]+$/.test(folder ?? "") || !book) throw new Error('Name a folder in storage/books and the book, for example: npm run import-book starter "Starter TOEIC"');
  const questions = checkBook(JSON.parse(readFileSync(join(storage, "books", folder, "questions.json"), "utf8")));
  const added = await saveBook(book, questions);
  console.log(`${added} new questions, ${questions.length - added} were already there.`);
  const { rows } = await db.query("SELECT title, count(questions.id)::int AS total FROM lessons LEFT JOIN questions ON lesson_id = lessons.id AND status = 'reviewed' WHERE body IS NOT NULL GROUP BY lessons.id HAVING count(questions.id) < 12");
  for (const { title, total } of rows) console.log(`"${title}" only has ${total} questions.`);
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
} finally {
  await db.end();
}
