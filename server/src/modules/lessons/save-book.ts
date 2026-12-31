import { db } from "../../database/pool.js";
import type { BookQuestion } from "./book-file.js";

/** Adds the questions of a book to their lessons, private. Questions that are already there are corrected and the ones no longer in the file are hidden, so it is safe to run again. What an admin changed by hand stays. */
export async function saveBook(book: string, questions: BookQuestion[]) {
  let added = 0;
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const passages = new Map<string, string>(); // set of questions -> the text, sound or picture they share
    for (const { number, part, stage, lesson, kind, prompt, choices, answer, accepted, explanation, set } of questions) {
      const place = await client.query<{ part_id: number; lesson_id: number }>(
        `SELECT parts.id AS part_id, lessons.id AS lesson_id FROM lessons JOIN certificates ON certificates.id = lessons.certificate_id
           JOIN parts ON parts.certificate_id = certificates.id
         WHERE certificates.name = 'TOEIC' AND parts.name = $1 AND stage = $2 AND title = $3`,
        [`Part ${part}`, stage, lesson],
      );
      if (!place.rows[0]) throw new Error(`Stage ${stage} has no lesson "${lesson}"`);
      const { part_id, lesson_id } = place.rows[0];
      const source = `${book} ${number}`;
      const old = (await client.query<{ id: string; passage_id: string | null; edited_at: Date | null }>("SELECT id, passage_id, edited_at FROM questions WHERE source = $1", [source])).rows[0];
      if (set && !passages.has(set.key)) {
        const files = [set.text ?? null, set.audio ?? null, set.image ?? null];
        const saved = old?.passage_id
          ? await client.query<{ id: string }>("UPDATE passages SET content = $1, audio_path = $2, image_path = $3 WHERE id = $4 AND NOT EXISTS (SELECT FROM questions WHERE passage_id = $4 AND edited_at IS NOT NULL) RETURNING id", [...files, old.passage_id])
          : await client.query<{ id: string }>("INSERT INTO passages (content, audio_path, image_path) VALUES ($1, $2, $3) RETURNING id", files);
        passages.set(set.key, saved.rows[0]?.id ?? old!.passage_id!); // only an old text can be left alone
      }
      if (old?.edited_at) continue;
      const values = [part_id, lesson_id, set ? passages.get(set.key) : null, kind, prompt || null, accepted, explanation, source];
      const { rows } = old
        ? await client.query<{ id: string }>("UPDATE questions SET part_id = $1, lesson_id = $2, passage_id = $3, kind = $4, prompt = $5, accepted = $6, explanation = $7, status = 'reviewed' WHERE source = $8 RETURNING id", values)
        : await client.query<{ id: string }>(
            "INSERT INTO questions (part_id, lesson_id, passage_id, kind, prompt, accepted, explanation, source, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'reviewed') RETURNING id",
            values,
          );
      if (!old) added++;
      await client.query("UPDATE options SET is_correct = false WHERE question_id = $1", [rows[0].id]); // only one may be right at any moment
      await client.query(
        `INSERT INTO options (question_id, label, content, is_correct) SELECT $1, chr(64 + place::int), content, chr(64 + place::int) = $3 FROM unnest($2::text[]) WITH ORDINALITY AS each (content, place)
         ON CONFLICT (question_id, label) DO UPDATE SET content = EXCLUDED.content, is_correct = EXCLUDED.is_correct`,
        [rows[0].id, choices, answer],
      );
    }
    // a question taken out of the file is no longer asked, the answers people gave stay
    await client.query("UPDATE questions SET status = 'draft' WHERE lesson_id IS NOT NULL AND edited_at IS NULL AND starts_with(source, $1) AND NOT source = ANY($2)", [`${book} `, questions.map(({ number }) => `${book} ${number}`)]);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  return added;
}
