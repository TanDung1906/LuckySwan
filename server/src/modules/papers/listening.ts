import { type Checked, clean, cleanChoice, firstDifference, isBox } from "./compare.js";

export type PaperQuestion = { number: number; prompt: string; a: string; b: string; c: string; d: string };
export type Picture = { page: number; number: number; top: number; left: number; bottom: number; right: number };
export type Paper = { questions: PaperQuestion[]; pictures: Picture[] };
export type ScriptQuestion = PaperQuestion & { answer: string; explanation: string };
export type Script = { questions: ScriptQuestion[]; talks: { first: number; text: string }[] };
export type CheckedListening = Checked & { picture?: Picture };

export const noAudio = "The audio is missing.";

export const partOf = (number: number) => (number <= 6 ? "Part 1" : number <= 31 ? "Part 2" : number <= 70 ? "Part 3" : "Part 4");

/** The first question of the set that shares one talk. Parts 1 and 2 have no sets. */
export const setOf = (number: number) => (number < 32 ? number : number - ((number - 32) % 3));

/** Ten to twelve questions for one request. A set is never cut in two. */
export const scriptParts = [[1, 6], [7, 18], [19, 31], [32, 43], [44, 55], [56, 67], [68, 79], [80, 91], [92, 100]] as const;

/** The pages of the script about these questions, with one page around them. A page number alone on a line does not count. */
export function scriptPages(texts: string[], first: number, last: number): string[] {
  const about = texts.flatMap((text, index) => {
    const numbers = [...text.matchAll(/^\s*(\d{1,3})\s*(?:([-–.])|$)/gm)].filter(([, number, mark]) => mark || Number(number) !== index + 1);
    return numbers.some(([, number]) => Number(number) >= first && Number(number) <= last) ? [index] : [];
  });
  return about.length ? texts.slice(Math.max(0, about[0] - 1), about.at(-1)! + 2) : texts;
}

const plain = (text: string) => ` ${text.normalize("NFKC").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;

/** The first sentence that is not in the file word for word. A sentence may go on after a page break. */
export function notInFile(text: string, file: string): string | undefined {
  const all = plain(file);
  return text.split(/\n+|(?<=[.?!])\s+/).find((sentence) => {
    const words = plain(sentence).trim().split(" ").filter(Boolean);
    const has = (some: string[]) => !some.length || all.includes(` ${some.join(" ")} `);
    return !Array.from({ length: words.length + 1 }, (_, at) => at).some((at) => has(words.slice(0, at)) && has(words.slice(at)));
  });
}

/** Puts the book, the script and the key together. Always returns all 100 Listening questions. */
export function checkListening(paper: Paper, script: Script, scriptText: string, key: Map<number, string>, hasAudio: (number: number) => boolean): CheckedListening[] {
  const printed = new Map(paper.questions.map((question) => [question.number, question]));
  const spoken = new Map(script.questions.map((question) => [question.number, question]));
  const talks = new Map(script.talks.map((talk) => [setOf(talk.first), talk.text.trim()]));
  const pictures = new Map(paper.pictures.filter(isBox).map((picture) => [setOf(picture.number), picture]));

  return Array.from({ length: 100 }, (_, index) => {
    const number = index + 1;
    const part = partOf(number);
    const isTalk = number > 31;
    const correct = key.get(number) ?? null;
    const problems: string[] = [];
    if (!correct) problems.push("The answer key was not clear. Choose the answer from the picture of the key.");

    const heard = spoken.get(number);
    const main = (isTalk && printed.get(number)) || heard;
    const read = ({ prompt, a, b, c, d }: PaperQuestion) => [part === "Part 1" ? "" : clean(prompt), ...(part === "Part 2" ? [a, b, c] : [a, b, c, d]).map(cleanChoice)];
    const names = ["the question", "answer A", "answer B", "answer C", "answer D"];
    const [prompt, ...choices] = main ? read(main) : ["", ...Array<string>(part === "Part 2" ? 3 : 4).fill("")];
    if (!main) problems.push("The AI did not find this question.");
    else {
      if (!prompt && part !== "Part 1") problems.push("The question is empty.");
      choices.forEach((choice, at) => choice || problems.push(`Answer ${"ABCD"[at]} is empty.`));
      if (!isTalk) {
        const changed = [prompt, ...choices].map((text) => notInFile(text, scriptText)).find(Boolean);
        if (changed) problems.push(`The script file does not say exactly this: "${changed}".`);
      } else if (!printed.has(number)) problems.push("Only the script has this question, it was not found in the book.");
      else if (!heard) problems.push("Only the book has this question, it was not found in the script.");
      else {
        read(heard).forEach((text, at) => {
          // The script often leaves out the last full stop, the book is right about it.
          const [book, file] = [[prompt, ...choices][at], text].map((one) => one.replace(/\.$/, ""));
          const difference = firstDifference(book, file);
          if (difference) problems.push(`The book and the script differ in ${names[at]}: ${difference}.`);
        });
      }
    }

    const talk = talks.get(setOf(number)) ?? "";
    if (number === setOf(number) && isTalk) {
      // Say it once, on the first question of the talk.
      const changed = talk && notInFile(talk, scriptText);
      if (!talk) problems.push("The script of this talk is missing.");
      else if (changed) problems.push(`The script file does not say exactly this: "${changed}".`);
    }
    const picture = pictures.get(setOf(number));
    if (!picture && (part === "Part 1" || /look at the graphic/i.test(prompt))) problems.push("The picture is missing. Draw its frame on the page.");
    if (!hasAudio(number)) problems.push(noAudio);
    return { number, prompt, choices, correct, passage: isTalk ? talk : "", problems, picture };
  });
}

export const paperPrompt = `These are scanned pages of a TOEIC Listening test.
questions: copy every question that is printed with its answer choices (questions 32 to 100). Copy every word exactly as printed, never correct or guess. a, b, c and d are the choices without their letters. Questions are in two columns: read the left column first. Leave out questions 7 to 31, which only say "Mark your answer".
pictures: find every photo, table, chart, map, list or form that belongs to a question. For each one give
page: the number of its image, from the label "Image 21:" before it. Never use the page number that is printed in the book.
number: the question number printed next to a photo, or the first question number directly below a table, chart, map, list or form.
top, left, bottom, right: the edges of the whole picture with its own title and border, from 0 to 1000 on its page. Leave out the question number and all question text. Do not list logos, watermarks, page tabs or the example photo in the directions.`;

export const scriptPrompt = (material: string, first: number, last: number, key: [number, string][]) => `You help Vietnamese learners understand TOEIC Listening questions.
Below are pages from a file with the scripts, the answers and a Vietnamese translation. The text of the English and the Vietnamese column can be mixed.
Use only questions ${first} to ${last}. Give every one of them.
questions: for each question
number: its number.
prompt, a, b, c, d: the English words exactly as in the file, without the letters. Never correct, shorten or translate them. In questions 1 to 6 leave prompt empty. In questions 7 to 31 the prompt is the first sentence that is spoken, there are only three choices, and d is empty.
answer: the letter that the file itself gives for this question. Use "none" when the file gives no letter. Never copy it from the official key.
explanation: a short explanation in simple Vietnamese for someone whose English is weak. Use your own words. Plain text, no Markdown, with these parts, each starting on a new line:
"Vì sao đúng: " why the right answer fits, in 1 to 3 sentences. For questions 32 to 100 quote the few English words of the talk that prove it.
"Vì sao các câu khác sai: " one short reason for each other choice, each on its own line, starting with its letter like "A. ".
"Dịch: " the Vietnamese translation of the question and of the right answer. For questions 1 to 6 translate only the right answer.
Always explain the right answer from the official key. When it is not in the key, use the answer of the file. Do not mention the file or the key.
talks: for each set of questions from 32 on, first is the number of its first question, and text is the whole English conversation or talk that is spoken before the questions, exactly as in the file. Start a new line for every speaker and keep the marks like "M:" or "W-Br:". Leave out the Vietnamese and the questions. Use an empty list when there are none.

OFFICIAL KEY
${key.map(([number, answer]) => `${number} ${answer}`).join(", ")}

FILE
${material}`;
