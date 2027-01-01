// Needs a spare database, like auth.db.test.ts. Skipped without TEST_DATABASE_URL.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, describe, test } from "node:test";
import { startServer } from "../../testing/start-server.js";

const databaseUrl = process.env.TEST_DATABASE_URL;
type Question = { id: string; kind: string; answered: boolean | null };
type Quiz = { id: string; questions: Question[] };

describe("the quick check with a real database", { skip: !databaseUrl && "TEST_DATABASE_URL is not set" }, async () => {
  if (!databaseUrl) return;
  const url = await startServer(databaseUrl);
  const { db } = await import("../../database/pool.js");
  const { hashToken } = await import("../../shared/current-user.js");
  const { finishExam } = await import("../../testing/finish-exam.js");
  const run = Date.now();
  const mail = (name: string) => `${name}.${run}@quiz.test`;
  let mai = "";
  let nam = "";
  let first = 0;
  let second = 0;

  async function signedIn(name: string) {
    const token = randomBytes(32).toString("hex");
    await db.query(
      `WITH u AS (INSERT INTO users (email, password_hash, email_verified_at) VALUES ($1, 'x', now()) RETURNING id),
            p AS (INSERT INTO profiles (user_id, display_name, certificate_id) SELECT u.id, 'Mai', certificates.id FROM u, certificates WHERE name = 'TOEIC')
       INSERT INTO sessions SELECT $2, id, now() + interval '1 hour' FROM u`,
      [mail(name), hashToken(token)],
    );
    await finishExam(mail(name));
    return `session=${token}`;
  }
  async function send(path: string, cookie: string, body?: unknown) {
    const response = await fetch(`${url}/api/${path}`, { headers: { "Content-Type": "application/json", cookie }, ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }) });
    return { status: response.status, data: await response.json().catch(() => undefined) };
  }
  async function answerTo(question: Question, isRight = true) {
    const { rows: [{ typed, label }] } = await db.query("SELECT accepted[1] AS typed, (SELECT label FROM options WHERE question_id = questions.id AND is_correct) AS label FROM questions WHERE id = $1", [question.id]);
    if (question.kind !== "choice") return { questionId: question.id, text: isRight ? typed : "no idea" };
    return { questionId: question.id, label: isRight ? label : label === "A" ? "B" : "A" };
  }
  /** Practices a lesson without a mistake. */
  async function practice(cookie: string, id: number) {
    const { questions } = (await send(`lessons/${id}/start`, cookie, {})).data;
    for (const question of questions) await send(`lessons/${id}/answer`, cookie, await answerTo(question));
    return send(`lessons/${id}/finish`, cookie, {});
  }
  const start = async (id: number): Promise<Quiz> => (await send(`lessons/${id}/quiz`, mai, {})).data.quiz;
  const lessonOf = async (question: Question) => (await db.query("SELECT lesson_id FROM questions WHERE id = $1", [question.id])).rows[0].lesson_id;
  const missed = async (question: Question) =>
    (await db.query("SELECT step, due_on IS NOT NULL AS waits FROM missed_questions WHERE question_id = $1 AND user_id = (SELECT id FROM users WHERE email = $2)", [question.id, mail("mai")])).rows[0];
  /** A day goes by. */
  async function sleep() {
    const user = "(SELECT id FROM users WHERE email = $1)";
    await db.query(`UPDATE missed_questions SET due_on = due_on - 1 WHERE user_id = ${user}`, [mail("mai")]);
    await db.query(`UPDATE quizzes SET finished_at = finished_at - interval '1 day' WHERE user_id = ${user}`, [mail("mai")]);
    await db.query(`UPDATE attempts SET submitted_at = submitted_at - interval '1 day' WHERE lesson_id IS NOT NULL AND user_id = ${user}`, [mail("mai")]);
    await db.query(`UPDATE user_reviews SET done_on = done_on - 1 WHERE user_id = ${user}`, [mail("mai")]);
  }

  before(async () => {
    mai = await signedIn("mai");
    nam = await signedIn("nam");
    const { lessons } = (await send("lessons", mai)).data;
    [first, second] = lessons.filter((one: { ready: boolean }) => one.ready).map((one: { id: number }) => one.id);
  });
  after(async () => {
    await db.query("DELETE FROM users WHERE email LIKE $1", [`%.${run}@quiz.test`]);
    await db.end();
  });

  let wrong: Question;
  test("it comes after the practice, hides the answers and survives a refresh", async () => {
    assert.equal((await send(`lessons/${first}/quiz`, "", {})).status, 401);
    assert.equal((await send(`lessons/${first}/quiz`, mai, {})).status, 409, "practice comes first");
    await practice(mai, first);
    assert.equal((await send("today", mai)).data.quiz.id, first);
    const [quiz, twice] = await Promise.all([start(first), start(first)]);
    assert.deepEqual(twice, quiz, "a double click gives the same one");
    assert.equal(quiz.questions.length, 6);
    assert.doesNotMatch(JSON.stringify(quiz), /"correct"|explanation|accepted/);
    for (const question of quiz.questions) assert.equal(await lessonOf(question), first);

    wrong = quiz.questions[0];
    const path = `quizzes/${quiz.id}`;
    assert.equal((await send(`${path}/answer`, nam, await answerTo(wrong))).status, 409, "only for its owner");
    assert.equal((await send(`${path}/answer`, mai, { questionId: "0", label: "A" })).status, 400);
    const reply = await send(`${path}/answer`, mai, await answerTo(wrong, false));
    assert.ok(!reply.data.isRight && reply.data.correct && reply.data.explanation);
    await send(`${path}/answer`, mai, await answerTo(wrong)); // asked again at the end, just to learn
    assert.equal((await start(first)).questions[0].answered, false);
    assert.equal((await send(`${path}/finish`, mai, {})).status, 400);
    for (const question of quiz.questions.slice(1)) await send(`${path}/answer`, mai, await answerTo(question));
    const { data } = await send(`${path}/finish`, mai, {});
    assert.deepEqual([data.right, data.total, data.again.map((one: { id: number }) => one.id)], [5, 6, [first]]);
    assert.equal((await send(`${path}/finish`, mai, {})).status, 409);
    assert.equal(await start(first), null, "once a day");
    assert.equal((await send("today", mai)).data.quiz, null);
  });

  test("a missed question comes back until it was right on two different days", async () => {
    assert.deepEqual(await missed(wrong), { step: 0, waits: true });
    for (const step of [1, 2]) {
      await sleep();
      const { missed: quiz } = (await send("today/review", mai, {})).data;
      assert.deepEqual(quiz.questions.map((one: Question) => one.id), [wrong.id]);
      await send(`quizzes/${quiz.id}/answer`, mai, await answerTo(wrong));
      assert.deepEqual((await send(`quizzes/${quiz.id}/finish`, mai, {})).data, { right: 1, total: 1, again: [] });
      await send("today/review/finish", mai, {});
      assert.deepEqual(await missed(wrong), { step, waits: step < 2 });
    }
    await sleep();
    assert.equal((await send("today/review", mai, {})).data.missed, null);
  });

  test("the next lesson also asks old questions, and a bad check takes no flower away", async () => {
    await practice(mai, second);
    const quiz = await start(second);
    assert.deepEqual(await Promise.all(quiz.questions.map(lessonOf)), [second, second, second, second, first, first]);
    const states = async () => (await send("lessons", mai)).data.lessons.map((one: { state: string }) => one.state);
    const before = await states();
    for (const question of quiz.questions) await send(`quizzes/${quiz.id}/answer`, mai, await answerTo(question, false));
    const { data } = await send(`quizzes/${quiz.id}/finish`, mai, {});
    assert.deepEqual([data.right, data.total, data.again.length], [0, 6, 2]);
    assert.deepEqual(await states(), before);
  });

  test("a review asks only what was learned, from every chosen part", async () => {
    const learned = async (cookie: string) => (await send("quizzes/learned", cookie)).data;
    assert.deepEqual(await learned(nam), { lessons: [], topics: [] });
    const { words } = (await send("words/topics/1", mai)).data;
    for (const { id, word } of words.slice(0, 3)) await send("words/answer", mai, { wordId: id, text: word });
    const { lessons, topics } = await learned(mai);
    assert.deepEqual(lessons.map(({ id, isWeak }: { id: number; isWeak: boolean }) => [id, isWeak]), [[first, true], [second, true]]);
    assert.deepEqual(topics.map(({ number, count, isWeak }: { number: number; count: number; isWeak: boolean }) => [number, count, isWeak]), [[1, 3, true]]);

    const review = (body: unknown, cookie = mai) => send("quizzes/review", cookie, body);
    for (const body of [{}, { lessons: [], topics: [], size: 10 }, { lessons: [first], topics: [], size: 11 }, { lessons: ["x"], topics: [], size: 10 }]) assert.equal((await review(body)).status, 400);
    assert.equal((await review({ lessons: [first], topics: [1], size: 10 }, nam)).status, 400, "nam learned nothing");

    const { data } = await review({ lessons: [first, second], topics: [1], size: 10 });
    assert.deepEqual([data.quiz.questions.length, data.words.length], [7, 3]);
    assert.deepEqual([...new Set(await Promise.all(data.quiz.questions.map(lessonOf)))].toSorted(), [first, second].toSorted());
    assert.doesNotMatch(JSON.stringify(data.quiz), /"correct"|explanation|accepted/);
    const few = (await review({ lessons: [], topics: [1], size: 30 })).data;
    assert.deepEqual([few.quiz, few.words.length], [null, 3], "fewer when there are not enough");
    assert.equal((await send(`quizzes/${data.quiz.id}/finish`, mai, {})).status, 409, "a new review ends the last one");
  });
});
