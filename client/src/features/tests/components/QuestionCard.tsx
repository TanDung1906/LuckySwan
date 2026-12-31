import type { Question } from "../types";
import { Marked } from "../../../shared/components/Passage";

/** One question with its choices. Once `correct` is known, it shows the right answer and why. */
export function QuestionCard({ question, locked, onChoose }: { question: Question; locked: boolean; onChoose: (label: string) => void }) {
  const { number, prompt, chosen, correct, explanation, choices } = question;
  const onlyLetters = choices.every((choice) => !choice.content);
  const mark = (label: string) => (label === correct ? "right" : correct && label === chosen ? "wrong" : "");
  return (
    <section className="question" id={`question-${number}`} aria-labelledby={`prompt-${number}`}>
      <h2 id={`prompt-${number}`}><span>{number}</span>{prompt ? <Marked text={prompt} /> : <span className="hidden">Question {number}</span>}</h2>
      <div className={onlyLetters ? "choices letters" : "choices"}>
        {choices.map(({ label, content }) => (
          <button key={label} type="button" className={mark(label)} aria-pressed={chosen === label} disabled={locked} onClick={() => onChoose(label)}>
            <i>{label}</i>
            {content}
            {mark(label) && <span className="hidden">{mark(label) === "right" ? " (right answer)" : " (your answer, wrong)"}</span>}
          </button>
        ))}
      </div>
      {correct && (
        <div className="why">
          <p className={chosen === correct ? "success" : "error"}>
            <strong>{chosen === correct ? "Correct" : chosen ? `Not ${chosen}, the answer is ${correct}` : `No answer, the right one is ${correct}`}</strong>
          </p>
          {explanation
            ? <p lang="vi">{explanation.trim().split(/^(Vì sao đúng:|Vì sao các câu khác sai:|Dịch:)/m).map((piece, index) => (index % 2 ? <strong key={index}>{piece}</strong> : piece))}</p>
            : <p className="soft">This question has no explanation.</p>}
        </div>
      )}
    </section>
  );
}
