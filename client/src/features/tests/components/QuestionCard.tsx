import type { Question } from "../types";
import { Marked } from "../../../shared/components/Passage";
import { t } from "../../../shared/language";

/** One question with its choices. Once `correct` is known, it shows the right answer and why. */
export function QuestionCard({ question, locked, onChoose }: { question: Question; locked: boolean; onChoose: (label: string) => void }) {
  const { number, prompt, chosen, correct, explanation, choices } = question;
  const onlyLetters = choices.every((choice) => !choice.content);
  const mark = (label: string) => (label === correct ? "right" : correct && label === chosen ? "wrong" : "");
  return (
    <section className="question" id={`question-${number}`} aria-labelledby={`prompt-${number}`}>
      <h2 id={`prompt-${number}`}><span>{number}</span>{prompt ? <span lang="en"><Marked text={prompt} /></span> : <span className="hidden">{t("Question {number}", { number })}</span>}</h2>
      <div className={onlyLetters ? "choices letters" : "choices"}>
        {choices.map(({ label, content }) => (
          <button key={label} type="button" className={mark(label)} aria-pressed={chosen === label} disabled={locked} onClick={() => onChoose(label)}>
            <i>{label}</i>
            {content && <span lang="en">{content}</span>}
            {mark(label) && <span className="hidden">{mark(label) === "right" ? t(" (right answer)") : t(" (your answer, wrong)")}</span>}
          </button>
        ))}
      </div>
      {correct && (
        <div className="why">
          <p className={chosen === correct ? "success" : "error"}>
            <strong>{chosen === correct ? t("Correct") : chosen ? t("Not {chosen}, the answer is {correct}", { chosen, correct }) : t("No answer, the right one is {correct}", { correct })}</strong>
          </p>
          {explanation
            ? <p lang="vi">{explanation.trim().split(/^(Vì sao đúng:|Vì sao các câu khác sai:|Dịch:)/m).map((piece, index) => (index % 2 ? <strong key={index}>{piece}</strong> : piece))}</p>
            : <p className="soft">{t("This question has no explanation.")}</p>}
        </div>
      )}
    </section>
  );
}
