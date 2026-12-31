import type { ReactNode } from "react";
import { Problem } from "./Problem";

type Question = { id: number | string; number: number; problems: string[] };

/** A list of red questions with what is wrong in each one. */
export function Report({ title, questions, onOpen }: { title: ReactNode; questions: Question[]; onOpen: (question: Question) => void }) {
  if (!questions.length) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul className="rows report">
        {questions.map((question) => (
          <li key={question.id}>
            <strong>{question.number}</strong>
            <span>{question.problems.map((problem) => <Problem key={problem} text={problem} />)}</span>
            <button onClick={() => onOpen(question)}>Check</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
