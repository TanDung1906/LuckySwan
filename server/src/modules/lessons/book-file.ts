import type { Kind } from "./choose.js";

/** One question of storage/books/<name>/questions.json. */
export type BookQuestion = {
  number: string; // its place in the book, such as "U9-P3-4"
  part: number;
  stage: number;
  lesson: string;
  kind: Kind;
  prompt: string; // empty when the question is only a picture or a gap in a text
  choices: string[]; // empty when the answer is typed
  answer: string | null; // the letter of the right choice
  accepted: string[]; // every right answer that is typed, the best one first
  explanation: string;
  set?: { key: string; text?: string; audio?: string; image?: string }; // shared by questions with the same key, files are in storage
};

/** Stops at the first question that was copied wrong and says which one. */
export function checkBook(questions: BookQuestion[]): BookQuestion[] {
  const numbers = new Set<string>();
  for (const { number, part, kind, prompt, choices, answer, accepted, explanation, set } of questions) {
    const stop = (reason: string) => new Error(`${number}: ${reason}`);
    if (numbers.has(number)) throw stop("it is there twice");
    numbers.add(number);
    if (!explanation.trim()) throw stop("the explanation is missing");
    if (!prompt.trim() && !set) throw stop("there is nothing to ask");
    if (part === 5 && prompt.split("_____").length !== 2 && kind !== "write") throw stop("the sentence needs one gap");
    if (kind !== "choice") {
      if (choices.length || !accepted.some((one) => one.trim())) throw stop("it needs an answer to type, and no choices");
      continue;
    }
    const [least, most] = part === 5 ? [2, 4] : part === 2 ? [3, 3] : [4, 4]; // grammar exercises may offer only two
    if (choices.length < least || choices.length > most || choices.some((one) => !one.trim())) throw stop("a choice is missing");
    if (new Set(choices).size !== choices.length) throw stop("two choices are the same");
    if (!answer || !"ABCD".slice(0, choices.length).includes(answer)) throw stop("the answer is not one of the choices");
  }
  return questions;
}
