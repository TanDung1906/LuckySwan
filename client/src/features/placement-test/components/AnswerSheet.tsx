import type { Question } from "../types";

type Props = { questions: Question[]; onChoose: (number: number, label: string) => void };

export function AnswerSheet({ questions, onChoose }: Props) {
  const parts = [...new Set(questions.map((question) => question.part))];
  return parts.map((part) => (
    <section key={part} className="sheet">
      <h3>{part}</h3>
      {questions.filter((question) => question.part === part).map(({ number, labels, chosen }) => (
        <fieldset key={number}>
          <legend className="hidden">Question {number}</legend>
          <span aria-hidden="true">{number}</span>
          {labels.map((label) => (
            <label key={label}>
              <input type="radio" name={`question-${number}`} checked={chosen === label} onChange={() => onChoose(number, label)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      ))}
    </section>
  ));
}
