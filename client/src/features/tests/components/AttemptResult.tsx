import type { Score } from "../../../shared/today";
import type { AttemptData } from "../types";
import { t } from "../../../shared/language";

/** How the learner did, by part. Each part can have different weak points. */
export function AttemptResult({ attempt, score, children }: { attempt: AttemptData; score: Score; children: React.ReactNode }) {
  const questions = attempt.sets.flatMap((set) => set.questions.map((question) => ({ ...question, part: set.part })));
  const right = (part: string) => questions.filter((question) => question.part === part && question.chosen === question.correct).length;
  const parts = [...new Set(questions.map((question) => question.part))];
  return (
    <section className="attempt-result">
      <div>
        <h1>{t("About {score} points", { score: score.listening + score.reading })}</h1>
        <p className="soft">{t("Out of 990. This is our estimate, not an official score.")}</p>
        <dl>
          <div><dt>Listening</dt><dd>{score.listening}</dd></div>
          <div><dt>Reading</dt><dd>{score.reading}</dd></div>
        </dl>
        <div className="attempt-buttons">{children}</div>
      </div>
      {parts.length > 1 && (
        <ul>
          {parts.map((part) => {
            const total = questions.filter((question) => question.part === part).length;
            return (
              <li key={part}>
                <span>{part}</span><span>{t("{n} of {all}", { n: right(part), all: total })}</span>
                <span className="bar" aria-hidden="true"><i style={{ width: `${(right(part) / total) * 100}%` }} /></span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
