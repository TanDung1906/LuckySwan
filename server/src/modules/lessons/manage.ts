import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";

const idOf = (req: Request) => (/^\d{1,18}$/.test(String(req.params.id)) ? String(req.params.id) : "0");

/** Every lesson with the number of its questions, for the admin. */
export async function countLessons(_req: Request, res: Response) {
  const { rows } = await db.query(
    `SELECT lessons.id, lessons.level, stage, group_name AS group, title,
       count(*) FILTER (WHERE status = 'reviewed' AND kind = 'choice')::int AS choice,
       count(*) FILTER (WHERE status = 'reviewed' AND kind = 'fill')::int AS fill,
       count(*) FILTER (WHERE status = 'reviewed' AND kind = 'write')::int AS write,
       count(*) FILTER (WHERE status = 'reviewed')::int AS total,
       count(*) FILTER (WHERE status <> 'reviewed')::int AS hidden
     FROM lessons LEFT JOIN questions ON lesson_id = lessons.id GROUP BY lessons.id ORDER BY stage, position`,
  );
  res.json({ lessons: rows });
}

/** One lesson with all its questions and their answers, also the hidden ones. */
export async function getLessonQuestions(req: Request, res: Response) {
  const lesson = await db.query("SELECT id, level, stage, title FROM lessons WHERE id = $1", [idOf(req)]);
  if (!lesson.rows[0]) {
    res.status(404).json({ error: "This lesson is not here." });
    return;
  }
  const { rows } = await db.query(
    `SELECT questions.id, source, kind, coalesce(prompt, '') AS prompt, accepted, coalesce(explanation, '') AS explanation, status <> 'reviewed' AS "isHidden",
       coalesce((SELECT json_agg(json_build_object('label', label, 'content', coalesce(content, '')) ORDER BY label) FROM options WHERE question_id = questions.id), '[]') AS choices,
       (SELECT label FROM options WHERE question_id = questions.id AND is_correct) AS correct,
       passages.content AS passage, passages.audio_path IS NOT NULL AS "hasAudio", passages.image_path IS NOT NULL AS "hasPicture",
       (SELECT count(*)::int FROM questions AS other WHERE other.passage_id = passages.id) AS "sharedBy"
     FROM questions LEFT JOIN passages ON passages.id = passage_id
     WHERE lesson_id = $1 ORDER BY status <> 'reviewed', kind, passage_id, questions.id`,
    [idOf(req)],
  );
  res.json({ ...lesson.rows[0], questions: rows });
}

const isText = (value: unknown, max: number): value is string => typeof value === "string" && value.trim() !== "" && value.length <= max && !value.includes("\0");

/** Saves a question the admin corrected. The kind and the number of choices stay as they are. */
export async function saveLessonQuestion(req: Request, res: Response) {
  const { prompt, passage, choices, correct, accepted, explanation } = req.body ?? {};
  const id = idOf(req);
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query<{ source: string; kind: string; passage_id: string | null; has_text: boolean; labels: string[] }>(
      `SELECT source, kind, passage_id, EXISTS (SELECT FROM passages WHERE id = passage_id AND content IS NOT NULL) AS has_text,
         ARRAY(SELECT label::text FROM options WHERE question_id = questions.id ORDER BY label) AS labels
       FROM questions WHERE id = $1 AND lesson_id IS NOT NULL FOR UPDATE`,
      [id],
    );
    const question = rows[0];
    const refuse = async (status: number, error: string) => {
      await client.query("ROLLBACK");
      res.status(status).json({ error });
    };
    if (!question) return await refuse(404, "This question is not here any more.");
    // a gap in a text or a picture needs no question of its own
    if (!isText(prompt, 2000) && !(prompt === "" && question.passage_id)) return await refuse(400, "Write the question.");
    if (question.has_text && !isText(passage, 20_000)) return await refuse(400, "Write the text for this question.");
    if (!isText(explanation, 5000)) return await refuse(400, "Write the explanation.");
    if (question.kind === "choice") {
      if (!Array.isArray(choices) || choices.length !== question.labels.length || !choices.every((choice) => isText(choice, 1000))) return await refuse(400, "Fill in every answer.");
      if (!question.labels.includes(correct)) return await refuse(400, "Choose the correct answer.");
    } else if (!Array.isArray(accepted) || accepted.length === 0 || accepted.length > 20 || !accepted.every((answer) => isText(answer, 300))) {
      return await refuse(400, "Write at least one correct answer.");
    }

    if (question.has_text) await client.query("UPDATE passages SET content = $2 WHERE id = $1", [question.passage_id, passage.trim()]);
    await client.query("UPDATE questions SET prompt = $2, explanation = $3, accepted = coalesce($4, accepted), edited_at = now() WHERE id = $1", [
      id,
      prompt.trim() || null,
      explanation.trim(),
      question.kind === "choice" ? null : accepted.map((answer: string) => answer.trim()),
    ]);
    if (question.kind === "choice") {
      // First no answer is correct, then one is: the database never allows two.
      await client.query("UPDATE options SET is_correct = false WHERE question_id = $1 AND is_correct", [id]);
      await client.query(
        `UPDATE options SET content = new.content, is_correct = options.label = $4 FROM unnest($2::text[], $3::text[]) AS new (label, content)
         WHERE question_id = $1 AND options.label = new.label`,
        [id, question.labels, choices.map((choice: string) => choice.trim()), correct],
      );
    }
    await client.query("COMMIT");
    await log(res.locals.userId, "Changed a lesson question", question.source);
    res.status(204).end();
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

/** A hidden question is no longer asked. The answers people gave stay. */
export const setHidden = (hide: boolean) => async (req: Request, res: Response) => {
  // A lesson without questions would close for the learners, so the last one stays.
  const { rows } = await db.query<{ source: string }>(
    `UPDATE questions SET status = $2, edited_at = now() WHERE id = $1 AND lesson_id IS NOT NULL
       AND ($2 = 'reviewed' OR EXISTS (SELECT FROM questions AS other WHERE other.lesson_id = questions.lesson_id AND other.id <> questions.id AND other.status = 'reviewed')) RETURNING source`,
    [idOf(req), hide ? "draft" : "reviewed"],
  );
  if (!rows[0]) {
    res.status(409).json({ error: "A lesson needs at least one question." });
    return;
  }
  await log(res.locals.userId, hide ? "Hid a lesson question" : "Showed a lesson question", rows[0].source);
  res.status(204).end();
};
