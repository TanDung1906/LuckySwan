import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { storage } from "../../shared/storage.js";
import { idOf } from "./papers.js";

const pageSize = 30;

/** Finds words in the question, its choices or its text. */
export async function findQuestions(req: Request, res: Response) {
  const search = String(req.query.search ?? "").replaceAll("\0", "").slice(0, 100);
  const part = String(req.query.part ?? "");
  const page = /^\d{1,5}$/.test(String(req.query.page)) ? Number(req.query.page) : 0;
  const { rows } = await db.query(
    `SELECT questions.id, prompt, parts.name AS part, position AS number, title, test_id AS "testId", problems <> '{}' AS "toCheck",
       (SELECT content FROM options WHERE question_id = questions.id AND is_correct) AS correct
     FROM questions JOIN parts ON parts.id = part_id JOIN test_questions ON test_questions.question_id = questions.id
       JOIN tests ON tests.id = test_id LEFT JOIN passages ON passages.id = passage_id
     WHERE book_id IS NOT NULL AND ($1 = '' OR parts.name = $1)
       AND ($2 = '' OR strpos(lower(concat_ws(' ', prompt, passages.content, (SELECT string_agg(content, ' ') FROM options WHERE question_id = questions.id))), lower($2)) > 0)
     ORDER BY tests.id, position LIMIT $3 OFFSET $4`,
    [part.replaceAll("\0", ""), search, pageSize + 1, page * pageSize],
  );
  res.json({ questions: rows.slice(0, pageSize), more: rows.length > pageSize });
}

export async function getQuestion(req: Request, res: Response) {
  const { rows } = await db.query(
    `SELECT questions.id, position AS number, title, test_id AS "testId", parts.name AS part, coalesce(prompt, '') AS prompt, passages.content AS passage,
       problems, cardinality(scan_paths) AS scans, key_path IS NOT NULL AS "hasKey", key_box AS "keyBox", coalesce(explanation, '') AS explanation,
       (SELECT json_agg(json_build_object('label', label, 'content', coalesce(content, '')) ORDER BY label) FROM options WHERE question_id = questions.id) AS choices,
       (SELECT label FROM options WHERE question_id = questions.id AND is_correct) AS correct
     FROM questions JOIN parts ON parts.id = part_id JOIN test_questions ON test_questions.question_id = questions.id
       JOIN tests ON tests.id = test_id LEFT JOIN passages ON passages.id = passage_id
     WHERE questions.id = $1 AND book_id IS NOT NULL`,
    [idOf(req)],
  );
  if (rows[0]) res.json(rows[0]);
  else res.status(404).json({ error: "This question is not here any more." });
}

/** Saves the question after the admin looked at it, so its problems are solved. */
export async function saveQuestion(req: Request, res: Response) {
  const { prompt, choices, correct, passage, explanation = "" } = req.body ?? {};
  const isText = (value: unknown, max: number): value is string => typeof value === "string" && value.length <= max && !value.includes("\0");
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query<{ part: string; passage_id: string | null; labels: string[]; title: string; position: number }>(
      `SELECT parts.name AS part, passage_id, title, position, (SELECT array_agg(label::text ORDER BY label) FROM options WHERE question_id = questions.id) AS labels
       FROM questions JOIN parts ON parts.id = part_id JOIN test_questions ON question_id = questions.id JOIN tests ON tests.id = test_id
       WHERE questions.id = $1 AND book_id IS NOT NULL FOR UPDATE OF questions`,
      [idOf(req)],
    );
    const question = rows[0];
    const refuse = async (status: number, error: string) => {
      await client.query("ROLLBACK");
      res.status(status).json({ error });
    };
    if (!question) return await refuse(404, "This question is not here any more.");
    if (!isText(prompt, 2000) || (!prompt.trim() && question.part !== "Part 6")) return await refuse(400, "Write the question.");
    if (!Array.isArray(choices) || choices.length !== question.labels.length || !choices.every((choice) => isText(choice, 1000) && choice.trim())) {
      return await refuse(400, "Fill in every answer.");
    }
    if (!question.labels.includes(correct)) return await refuse(400, "Choose the correct answer.");
    const needsText = question.part !== "Part 5";
    if (needsText && (!isText(passage, 20_000) || !passage.trim())) return await refuse(400, "Write the text for this question.");

    if (!isText(explanation, 5000)) return await refuse(400, "The explanation is too long.");

    let passageId = question.passage_id;
    if (needsText && passageId) await client.query("UPDATE passages SET content = $2 WHERE id = $1", [passageId, passage.trim()]);
    else if (needsText) passageId = (await client.query<{ id: string }>("INSERT INTO passages (content) VALUES ($1) RETURNING id", [passage.trim()])).rows[0].id;
    await client.query("UPDATE questions SET prompt = $2, passage_id = $3, explanation = $4, problems = '{}' WHERE id = $1", [idOf(req), prompt.trim() || null, passageId, explanation.trim() || null]);
    // First no answer is correct, then one is: the database never allows two.
    await client.query("UPDATE options SET is_correct = false WHERE question_id = $1 AND is_correct", [idOf(req)]);
    await client.query(
      `UPDATE options SET content = new.content, is_correct = options.label = $4 FROM unnest($2::text[], $3::text[]) AS new (label, content)
       WHERE question_id = $1 AND options.label = new.label`,
      [idOf(req), question.labels, choices.map((choice: string) => choice.trim()), correct],
    );
    await client.query("COMMIT");
    await log(res.locals.userId, "Checked a question", `${question.title}, question ${question.position}`);
    res.status(204).end();
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

/** One scanned page of a question. The path comes from the database, never from the address. */
export async function sendScan(req: Request, res: Response) {
  const index = /^\d{1,2}$/.test(String(req.params.index)) ? Number(req.params.index) : -1;
  const { rows } = await db.query<{ path: string | null }>("SELECT scan_paths[$2] AS path FROM questions WHERE id = $1", [idOf(req), index + 1]);
  if (rows[0]?.path) res.sendFile(rows[0].path, { root: storage });
  else res.status(404).json({ error: "This page is not here." });
}

/** The page of the answer key for the test of this question. */
export async function sendKey(req: Request, res: Response) {
  const { rows } = await db.query<{ key_path: string | null }>("SELECT key_path FROM tests JOIN test_questions ON test_id = tests.id WHERE question_id = $1", [idOf(req)]);
  if (rows[0]?.key_path) res.sendFile(rows[0].key_path, { root: storage });
  else res.status(404).json({ error: "This page is not here." });
}
