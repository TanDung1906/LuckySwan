import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { storage } from "../../shared/storage.js";
import { compareWithFile } from "./explanations.js";
import { askGemini } from "./gemini.js";
import { checkListening, type Paper, paperPrompt, partOf, type Script, scriptPages, scriptParts, scriptPrompt, setOf } from "./listening.js";
import { pagesOf } from "./outline.js";
import { type Book, inParallel, letter, list, number, object, once, openPdf, outlineOf, percent, type Report, saveQuestions, scanOf, text } from "./read-papers.js";

const choices = { prompt: text, a: text, b: text, c: text, d: text };
const paperSchema = object({
  questions: list(object({ number, ...choices })),
  pictures: list(object({ page: number, number, top: number, left: number, bottom: number, right: number })),
});
const scriptSchema = object({
  questions: list(object({ number, ...choices, answer: letter, explanation: text })),
  talks: list(object({ first: number, text })),
});

/** Makes the 100 Listening questions of one test from the book, the script, the answer key and the audio files. */
export async function readListening(book: Book, testId: number, testNumber: number, signal: AbortSignal, report: Report) {
  const { folder } = book;
  const test = await outlineOf(folder, "listening", testNumber);
  const key = new Map(test.key);

  const textsFile = join(storage, folder, "pages", `script-${testNumber}.json`);
  // shortcut: Listening needs a script file, let the AI listen to the audio if a book comes without one
  await openPdf("page-texts.ts", [join(storage, folder, `script-${testNumber}.pdf`), textsFile], signal).catch((error) => {
    signal.throwIfAborted();
    throw new Error(`Test ${testNumber} has no script file. Add LC${testNumber}.pdf to the folder and import the book again.`, { cause: error });
  });
  const texts: string[] = JSON.parse(await readFile(textsFile, "utf8"));
  if (!texts.some((page) => /\(B\)/.test(page))) throw new Error(`LC${testNumber}.pdf is a scan without text. Listening needs a script with text.`);

  // Questions 7 to 31 are not printed, so their page has nothing to read.
  const printed = test.pages.filter((page) => page.last && !(page.first >= 7 && page.last <= 31));
  const pairs = Array.from({ length: Math.ceil(printed.length / 2) }, (_, index) => printed.slice(index * 2, index * 2 + 2));
  const total = pairs.length + scriptParts.length;
  let done = 0;
  const said = async <T>(answer: T) => {
    await report(`Making the questions, ${percent(++done, total)}`);
    return answer;
  };
  await report("Making the questions, 0%");

  const papers = await inParallel(pairs, async (pages) =>
    said(
      await once(folder, `listening-read-${pages[0].page}`, () => {
        let asked = 0; // after 3 times keep what there is, the report shows the admin what is missing
        const numbers = pages.flatMap(({ first, last }) => Array.from({ length: last - first + 1 }, (_, index) => first + index)).filter((one) => one > 31);
        return askGemini<Paper>(pages.map(({ page }) => ({ name: `Image ${page}`, path: join(storage, scanOf(folder, "listening", page)) })), paperPrompt, paperSchema, signal, ({ questions }) => {
          asked++;
          return asked === 3 || numbers.every((one) => questions.some((question) => question.number === one));
        });
      }),
    ),
  );
  const scripts = await inParallel([...scriptParts], async ([first, last]) =>
    said(
      await once(folder, `script-${testNumber}-${first}`, () => {
        let asked = 0;
        const numbers = Array.from({ length: last - first + 1 }, (_, index) => first + index);
        const prompt = scriptPrompt(scriptPages(texts, first, last).join("\n"), first, last, numbers.flatMap((one) => (key.has(one) ? [[one, key.get(one)!] as [number, string]] : [])));
        return askGemini<Script>([], prompt, scriptSchema, signal, ({ questions, talks }) => {
          asked++;
          const isWhole = numbers.every((one) => questions.some((question) => question.number === one && question.a && question.explanation.trim()) && (one < 32 || talks.some((talk) => setOf(talk.first) === setOf(one) && talk.text.trim())));
          return asked === 3 || isWhole;
        });
      }),
    ),
  );
  const paper: Paper = { questions: papers.flatMap((one) => one.questions), pictures: papers.flatMap((one) => one.pictures) };
  const script: Script = {
    // A request also sees the pages around its questions, so only its own questions count.
    questions: scripts.flatMap((one, index) => one.questions.filter((question) => question.number >= scriptParts[index][0] && question.number <= scriptParts[index][1])),
    talks: scripts.flatMap((one, index) => one.talks.filter((talk) => talk.first >= scriptParts[index][0] && talk.first <= scriptParts[index][1])),
  };

  // audio-3-32-34.mp3 is the sound of questions 32 to 34 in Test 3.
  const audio = new Map<number, string>();
  for (const file of await readdir(join(storage, folder, "audio")).catch(() => [])) {
    const [, of, first, last] = /^audio-(\d+)-(\d+)(?:-(\d+))?\.mp3$/.exec(file)?.map(Number) ?? [];
    if (of === testNumber) for (let one = first; one <= (last || first); one++) audio.set(one, `${folder}/audio/${file}`);
  }

  const heard = new Map(script.questions.map((question) => [question.number, question]));
  const checked = checkListening(paper, script, texts.join("\n"), key, (one) => audio.has(one)).map((question) => compareWithFile(question, heard.get(question.number)?.answer ?? "none", "script file"));
  const cutOut = (question: (typeof checked)[number]) => {
    if (!question.picture) return undefined;
    const { page, top, left, bottom, right } = question.picture;
    const edge = question.number > 31 ? 5 : 0; // the thin border of a table is easily cut off
    return { path: `${folder}/pictures/${testNumber}-${setOf(question.number)}.jpg`, scan: scanOf(folder, "listening", page), box: [Math.max(0, top - edge), Math.max(0, left - edge), Math.min(1000, bottom + edge), Math.min(1000, right + edge)] };
  };
  const cuts = checked.filter((question) => question.number === setOf(question.number)).flatMap((question) => cutOut(question) ?? []);
  if (cuts.length) await openPdf("cut-pictures.ts", [JSON.stringify(cuts.map(({ path, scan, box }) => ({ from: join(storage, scan), box, to: join(storage, path) })))], signal);
  signal.throwIfAborted();
  await saveQuestions(
    book,
    testId,
    checked.map((question) => ({
      ...question,
      part: partOf(question.number),
      explanation: heard.get(question.number)?.explanation ?? "",
      scans: pagesOf(question.number, test.pages).map((page) => scanOf(folder, "listening", page)),
      passage: { key: String(setOf(question.number)), content: question.passage, audio: audio.get(question.number), image: cutOut(question) },
    })),
  );
}
