import { join } from "node:path";
import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { storage } from "../../shared/storage.js";
import { askGemini } from "./gemini.js";
import { idOf } from "./papers.js";
import { object, once, text } from "./read-papers.js";

type Suggestion = { answer: string; explanation: string };
type ToSolve = { folder: string; part: string; number: number; prompt: string | null; passage: string | null; image: string | null; choices: string[]; labels: string[] };

/** It does not name the answers of the documents, so they cannot lead the AI. */
const solvePrompt = ({ part, number, prompt, passage, image, choices }: ToSolve) => `You are a careful TOEIC teacher. Solve this question of TOEIC ${part} yourself.
First write the explanation, then choose the answer.
explanation: in simple Vietnamese for someone whose English is weak, 2 to 5 sentences. Say why the right answer fits and why the choice that looks closest is wrong. When there is a text, quote the few English words that prove it. Plain text, no Markdown.
answer: only the letter of the right answer.
${image ? "The picture belongs to the question." : ""}
${passage ? `TEXT\n${passage}\n` : ""}
QUESTION ${number}
${prompt || (part === "Part 1" ? "Which statement describes the picture?" : `Which choice fits blank ${number} in the text?`)}
${choices.join("\n")}`;

const running = new Map<number, Promise<Suggestion>>(); // a page that asks twice uses one request

/** What the AI thinks the answer is. Only a hint for the admin: it is asked once, kept in a file, and never saved in the question. */
export async function getSuggestion(req: Request, res: Response) {
  const id = idOf(req);
  const { rows } = await db.query<ToSolve>(
    `SELECT folder, parts.name AS part, position AS number, prompt, passages.content AS passage, passages.image_path AS image,
       (SELECT array_agg(label || '. ' || coalesce(content, '') ORDER BY label) FROM options WHERE question_id = questions.id) AS choices,
       (SELECT array_agg(label::text ORDER BY label) FROM options WHERE question_id = questions.id) AS labels
     FROM questions JOIN parts ON parts.id = part_id JOIN test_questions ON question_id = questions.id JOIN tests ON tests.id = test_id
       JOIN books ON books.id = book_id LEFT JOIN passages ON passages.id = passage_id WHERE questions.id = $1`,
    [id],
  );
  const question = rows[0];
  if (!question) return void res.status(404).json({ error: "This question is not here any more." });

  const schema = { ...object({ explanation: text, answer: { type: "STRING", enum: question.labels } }), propertyOrdering: ["explanation", "answer"] };
  const pictures = question.image ? [{ name: "Picture", path: join(storage, question.image) }] : [];
  const work = running.get(id) ?? once(question.folder, `suggestion-${id}`, () =>
    askGemini<Suggestion>(pictures, solvePrompt(question), schema, AbortSignal.timeout(60_000), ({ answer, explanation }) => question.labels.includes(answer) && Boolean(explanation?.trim())),
  ).finally(() => running.delete(id));
  running.set(id, work);
  try {
    res.json(await work);
  } catch (error) {
    console.error("No suggestion for question", id, error);
    res.status(503).json({ error: "The AI cannot answer right now." });
  }
}
