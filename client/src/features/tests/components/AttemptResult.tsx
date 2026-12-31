import type { AttemptData } from "../types";

/** How the learner did, by part. Each part can have different weak points. */
export function AttemptResult({ attempt, children }: { attempt: AttemptData; children: React.ReactNode }) {
  const questions = attempt.sets.flatMap((set) => set.questions.map((question) => ({ ...question, part: set.part })));
  const right = (part?: string) => questions.filter((question) => (!part || question.part === part) && question.chosen === question.correct).length;
  const parts = [...new Set(questions.map((question) => question.part))];
  return (
    <section className="attempt-result">
      <div>
        <h1>{attempt.score === null ? `${right()} of ${questions.length} correct` : `About ${attempt.score} points`}</h1>
        {attempt.score !== null && <p className="soft">{right()} of {questions.length} correct. The points are our estimate out of 495, not an official score.</p>}
        <div className="attempt-buttons">{children}</div>
      </div>
      {parts.length > 1 && (
        <ul>
          {parts.map((part) => {
            const total = questions.filter((question) => question.part === part).length;
            return (
              <li key={part}>
                <span>{part}</span><span>{right(part)} of {total}</span>
                <span className="bar" aria-hidden="true"><i style={{ width: `${(right(part) / total) * 100}%` }} /></span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
