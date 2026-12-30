import { db } from "../../database/pool.js";
import { labelsOf, partOf } from "./answer-key.js";

type Paper = {
  title: string;
  key: Map<number, string>;
  listeningPath: string;
  readingPath: string;
  audioPath: string | null;
};

/**
 * Saves a TOEIC paper and its answer key. The questions themselves stay in the PDF files.
 * shortcut: the newest paper becomes the placement test, add a choice once the Tests page exists
 */
export async function saveToeicTest({ title, key, listeningPath, readingPath, audioPath }: Paper) {
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    await client.query("UPDATE tests SET is_placement = false WHERE certificate_id = (SELECT id FROM certificates WHERE name = 'TOEIC')");
    const { rows } = await client.query<{ id: number }>(
      `INSERT INTO tests (certificate_id, title, audio_path, listening_path, reading_path, is_placement)
       SELECT id, $1, $2, $3, $4, true FROM certificates WHERE name = 'TOEIC' RETURNING id`,
      [title, audioPath, listeningPath, readingPath],
    );
    for (const [number, correct] of key) {
      await client.query(
        `WITH question AS (
           INSERT INTO questions (part_id, source, status)
           SELECT parts.id, $1, 'reviewed' FROM parts JOIN certificates ON certificates.id = certificate_id
           WHERE certificates.name = 'TOEIC' AND parts.name = $2 RETURNING id
         ), choices AS (
           INSERT INTO options (question_id, label, is_correct)
           SELECT question.id, label, label = $4 FROM question, unnest($3::text[]) AS label
         )
         INSERT INTO test_questions (test_id, question_id, position) SELECT $5, id, $6 FROM question`,
        [title, partOf(number), labelsOf(number), correct, rows[0].id, number],
      );
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
