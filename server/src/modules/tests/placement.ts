import type { Request, Response } from "express";
import { db } from "../../database/pool.js";
import { log } from "../../shared/log.js";
import { storage } from "../../shared/storage.js";

type Paper = {
  testId: number;
  title: string;
  audioPath: string | null;
  listeningPath: string;
  readingPath: string;
  attemptId: string | null;
  phase: "new" | "listening" | "reading" | "done";
  secondsIn: number | null;
  secondsLeft: number | null;
};

/** The placement test for the user's certificate, with their attempt. Each user takes it once. */
async function findPaper(userId: string): Promise<Paper | undefined> {
  const { rows } = await db.query<Paper>(
    `SELECT tests.id AS "testId", title, audio_path AS "audioPath", listening_path AS "listeningPath",
       reading_path AS "readingPath", attempts.id AS "attemptId",
       CASE WHEN attempts.id IS NULL THEN 'new' WHEN submitted_at IS NOT NULL THEN 'done'
         WHEN reading_started_at IS NOT NULL THEN 'reading' ELSE 'listening' END AS phase,
       extract(epoch FROM now() - started_at)::float AS "secondsIn",
       greatest(0, extract(epoch FROM reading_started_at + interval '75 minutes' - now()))::float AS "secondsLeft"
     FROM profiles JOIN tests ON tests.certificate_id = profiles.certificate_id AND is_placement
       LEFT JOIN attempts ON attempts.test_id = tests.id AND attempts.user_id = profiles.user_id
     WHERE profiles.user_id = $1`,
    [userId],
  );
  return rows[0];
}

/** shortcut: a straight line from 5 to 495, use the paper's own score table once we have one */
export const estimateScore = (correct: number, total: number) =>
  total ? Math.max(5, Math.round(((correct / total) * 495) / 5) * 5) : 0;

async function getResult(paper: Paper) {
  const { rows: parts } = await db.query<{ name: string; skill: string; total: number; correct: number }>(
    `SELECT parts.name, skill, count(*)::int AS total, count(*) FILTER (WHERE is_correct)::int AS correct
     FROM test_questions JOIN questions ON questions.id = test_questions.question_id JOIN parts ON parts.id = part_id
       LEFT JOIN answers ON answers.question_id = questions.id AND attempt_id = $2
       LEFT JOIN options ON options.id = option_id
     WHERE test_id = $1 GROUP BY parts.id ORDER BY parts.name`,
    [paper.testId, paper.attemptId],
  );
  const score = (skill: string) => {
    const own = parts.filter((part) => part.skill === skill);
    const sum = (field: "correct" | "total") => own.reduce((all, part) => all + part[field], 0);
    return estimateScore(sum("correct"), sum("total"));
  };
  return { parts, listening: score("listening"), reading: score("reading") };
}

export async function getPlacement(_req: Request, res: Response) {
  const paper = await findPaper(res.locals.userId);
  if (!paper) {
    res.status(404).json({ error: "There is no placement test yet" });
    return;
  }
  const { title, phase, secondsIn, secondsLeft } = paper;
  // Never send is_correct here: the page would give the answers away.
  const { rows: questions } = await db.query(
    `SELECT position AS number, parts.name AS part, skill, chosen.label AS chosen,
       (SELECT array_agg(label::text ORDER BY label) FROM options WHERE question_id = questions.id) AS labels
     FROM test_questions JOIN questions ON questions.id = question_id JOIN parts ON parts.id = part_id
       LEFT JOIN answers ON answers.question_id = questions.id AND attempt_id = $2
       LEFT JOIN options AS chosen ON chosen.id = option_id
     WHERE test_id = $1 ORDER BY position`,
    [paper.testId, paper.attemptId],
  );
  const result = phase === "done" ? await getResult(paper) : undefined;
  res.json({ title, hasAudio: paper.audioPath !== null, phase, secondsIn, secondsLeft, questions, result });
}

export async function startPlacement(_req: Request, res: Response) {
  const paper = await findPaper(res.locals.userId);
  if (paper?.phase !== "new") {
    res.status(409).json({ error: "You cannot start this test" });
    return;
  }
  // A double click must not start two attempts.
  await db.query("INSERT INTO attempts (user_id, test_id) VALUES ($1, $2) ON CONFLICT DO NOTHING", [res.locals.userId, paper.testId]);
  res.status(204).end();
}

export async function saveAnswer(req: Request, res: Response) {
  const { number, label } = req.body ?? {};
  if (!Number.isInteger(number) || number < 1 || number > 200 || typeof label !== "string" || !/^[A-D]$/.test(label)) {
    res.status(400).json({ error: "Choose an answer from the sheet" });
    return;
  }
  const paper = await findPaper(res.locals.userId);
  // One extra minute, so an answer chosen in the last second still arrives in time.
  const { rowCount } = await db.query(
    `INSERT INTO answers (attempt_id, question_id, option_id)
     SELECT attempts.id, questions.id, options.id
     FROM attempts JOIN test_questions USING (test_id) JOIN questions ON questions.id = test_questions.question_id
       JOIN parts ON parts.id = questions.part_id JOIN options ON options.question_id = questions.id
     WHERE attempts.id = $1 AND position = $2 AND label = $3 AND submitted_at IS NULL
       AND CASE skill WHEN 'listening' THEN reading_started_at IS NULL
         ELSE reading_started_at > now() - interval '76 minutes' END
     ON CONFLICT (attempt_id, question_id) DO UPDATE SET option_id = excluded.option_id, answered_at = now()`,
    [paper?.attemptId ?? null, number, label],
  );
  if (rowCount) res.status(204).end();
  else res.status(409).json({ error: "This part of the test is closed" });
}

export async function startReading(_req: Request, res: Response) {
  const paper = await findPaper(res.locals.userId);
  await db.query("UPDATE attempts SET reading_started_at = now() WHERE id = $1 AND reading_started_at IS NULL AND submitted_at IS NULL", [
    paper?.attemptId ?? null,
  ]);
  res.status(204).end();
}

export async function submitPlacement(_req: Request, res: Response) {
  const paper = await findPaper(res.locals.userId);
  if (paper?.phase !== "reading" && paper?.phase !== "done") {
    res.status(409).json({ error: "Finish the Listening part first" });
    return;
  }
  const { rowCount } = await db.query("UPDATE attempts SET submitted_at = now() WHERE id = $1 AND submitted_at IS NULL", [paper.attemptId]);
  if (rowCount) await log(res.locals.userId, "Finished the placement test", paper.title);
  res.status(204).end();
}

/** The papers are private, so only someone taking the test can open them. */
export async function sendFile(req: Request, res: Response) {
  const paper = await findPaper(res.locals.userId);
  const open = paper?.phase === "listening" || paper?.phase === "reading";
  const files: Record<string, string | null | undefined> = {
    "listening.pdf": paper?.listeningPath,
    "reading.pdf": paper?.phase === "reading" ? paper.readingPath : null,
    "audio.mp3": paper?.phase === "listening" ? paper.audioPath : null,
  };
  const path = open && Object.hasOwn(files, String(req.params.file)) && files[String(req.params.file)];
  if (path) res.sendFile(path, { root: storage });
  else res.status(404).json({ error: "File not found" });
}
