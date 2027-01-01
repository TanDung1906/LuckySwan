import { useEffect, useState } from "react";
import { Link } from "react-router";
import { post } from "../../shared/api";
import { RunningDuckling } from "../../shared/components/Cygnet";
import { Hatch } from "../../shared/components/Egg";
import { notify } from "../../shared/notify";
import { Practice } from "./Practice";
import type { CheckResult, Quiz } from "./types";
import { t, tName } from "../../shared/language";

const FEW = 5;

/** A few questions right after a lesson. It ends without a result when this lesson was checked today, or when we cannot load it. */
export function QuickCheck({ lessonId, onEnd }: { lessonId: number; onEnd: (result?: CheckResult) => void }) {
  const [quiz, setQuiz] = useState<Quiz>();
  useEffect(() => {
    let isHere = true;
    post<{ quiz: Quiz | null }>(`/api/lessons/${lessonId}/quiz`, {}).then(({ status, data }) => {
      if (!isHere) return;
      if (data?.quiz) return setQuiz(data.quiz);
      if (status !== 200) notify(t("We could not load the quick check. Your lesson is saved."), "error");
      onEnd();
    });
    return () => { isHere = false; };
  }, []);
  if (!quiz) return <div className="loading" role="status"><RunningDuckling />{t("Loading...")}</div>;
  const count = quiz.questions.length;
  return (
    <>
      <p className="mixed-title">{t("Quick check")}</p>
      {count < FEW && <p className="soft">{t("We have only {n} questions for this one today.", { n: count })}</p>}
      <Practice<CheckResult> api={`/api/quizzes/${quiz.id}`} title={t("Quick check")} questions={quiz.questions} onEnd={onEnd} />
    </>
  );
}

/** How the check went: right answers, and what to look at again. Every check hatches an egg, also a bad one. */
export function Checked({ result: { right, total, again, topics = [] } }: { result: CheckResult }) {
  return (
    <>
      <Hatch />
      <h1 ref={(title) => title?.focus({ preventScroll: true })} tabIndex={-1}>{t("{n}/{all} right", { n: right, all: total })}</h1>
      {again.length + topics.length === 0 ? <p>{t("You remember all of it.")}</p> : (
        <>
          <p>{t("We ask what you missed again tomorrow. To look at again:")}</p>
          <div className="again">{again.map(({ id, title }) => <Link key={id} className="button small" to={`/learn/${id}`}>{tName(title)}</Link>)}{topics.map(({ number, topic }) => <Link key={topic} className="button small" to={`/words/${number}`} lang="en">{topic}</Link>)}</div>
        </>
      )}
    </>
  );
}
