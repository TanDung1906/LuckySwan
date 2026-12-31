import type { Checked } from "./compare.js";

/** What the explanation file says about one question. answer is a letter, or "none" when the file names no letter. */
export type Explained = { number: number; answer: string; explanation: string };

/** The pages about these questions, and one page around them, because a set starts with its text. */
export function pagesAbout(texts: string[], first: number, last: number): string[] {
  const about = texts.flatMap((text, index) => ([...text.matchAll(/^\s*(\d{3})\b/gm)].some(([, number]) => Number(number) >= first && Number(number) <= last) ? [index] : []));
  return about.length ? texts.slice(Math.max(0, about[0] - 1), about.at(-1)! + 2) : texts;
}

/** Compares the two documents. The answer key always wins, the other file only helps when the key was not clear. */
export function compareWithFile<T extends Checked>(question: T, answer: string, file = "explanation file"): T {
  if (!/^[A-D]$/.test(answer) || answer === question.correct) return question;
  if (question.correct) return { ...question, problems: [...question.problems, `The answer key says ${question.correct}, but the ${file} says ${answer}.`] };
  const others = question.problems.filter((problem) => !problem.startsWith("The answer key was not clear."));
  return { ...question, correct: answer, problems: [...others, `The answer key was not clear. The ${file} says ${answer}. Compare it with the picture of the key.`] };
}

export const explainPrompt = (material: string, questions: object[]) => `You help Vietnamese learners understand TOEIC Reading questions.
Below are pages from a Vietnamese explanation file, then the questions with the right answer from the official key.
For every question give:
number: its number.
answer: the letter that the explanation file itself chooses for this question. Use "none" when the file names no letter. Never copy it from the official key.
explanation: a short explanation in simple Vietnamese for someone whose English is weak, based on what the file says. Use your own words and correct any spelling mistakes. Plain text, no Markdown, with these parts, each starting on a new line:
"Vì sao đúng: " why the right answer fits, in 1 to 3 sentences. For questions 147 and later, quote the few words in the text that prove it.
"Vì sao các câu khác sai: " one short reason for each of the other three choices, each on its own line, starting with its letter like "A. ".
"Dịch: " the Vietnamese translation of the question. For Part 5 translate the whole sentence with the right answer in it. For Part 6 translate only the sentence with the blank filled in.
Always explain the right answer from the official key. When the key is "not known", use the answer of the file. Do not mention the file or the key.

EXPLANATION FILE
${material}

QUESTIONS
${JSON.stringify(questions)}`;
