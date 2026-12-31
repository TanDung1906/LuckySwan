import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { post } from "../../shared/api";
import { RunningDuckling } from "../../shared/components/Cygnet";
import { notify } from "../../shared/notify";
import { LessonText } from "./LessonText";
import { Lily } from "./Lily";
import { Practice } from "./Practice";
import type { LessonData, Question, Result } from "./types";
import { t, tName } from "../../shared/language";
import "./learn.css";

/** Another lesson is another page, so nothing of the last one stays. */
export function Lesson() {
  const { lessonId = "" } = useParams();
  return <OneLesson key={lessonId} id={lessonId} />;
}

/** Read the lesson, practice it, then see how it went. */
function OneLesson({ id }: { id: string }) {
  const api = `/api/lessons/${encodeURIComponent(id)}`;
  const [lesson, setLesson] = useState<LessonData>();
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState("");
  const [questions, setQuestions] = useState<Question[]>(); // empty while reading the lesson
  const [result, setResult] = useState<Result>();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(api)
      .then(async (response) => {
        if (response.status === 404) setMissing(true);
        else if (response.ok) setLesson(await response.json());
        else throw new Error(`Status ${response.status}`);
      })
      .catch(() => setError(t("We could not load this lesson. Refresh to try again.")));
  }, [api]);
  useEffect(() => { window.scrollTo(0, 0); }, [questions, result]);

  async function start() {
    setBusy(true);
    const { status, data } = await post<{ questions: Question[] }>(`${api}/start`, {});
    if (status === 200 && data) setQuestions(data.questions);
    else notify(t("We could not start the practice. Try again in a moment."), "error");
    setBusy(false);
  }

  if (missing) {
    return (
      <main className="wrap not-ready">
        <h1>{t("This lesson is not ready yet")}</h1>
        <Link className="button main" to="/learn">{t("All lessons")}</Link>
      </main>
    );
  }
  if (!lesson) return error ? <p className="wrap error" role="alert">{error}</p> : <div className="loading" role="status"><RunningDuckling />{t("Loading the lesson...")}</div>;

  const { body } = lesson;
  const title = tName(lesson.title);
  if (result) return <TheEnd title={title} result={result} onAgain={() => { setResult(undefined); setQuestions(undefined); }} />;
  return (
    <>
      <title>{`${title} - LuckySwan`}</title>
      <div className="lesson-bar">
        <div className="wrap">
          <Link className="button small" to="/learn">{t("All lessons")}</Link>
          <ol>
            <li aria-current={questions ? undefined : "step"}>{t("Learn")}</li>
            <li aria-current={questions ? "step" : undefined}>{t("Practice")}</li>
          </ol>
        </div>
      </div>
      <main className="wrap">
        <div className={questions ? "lesson practicing" : "lesson"}>
          {questions ? <Practice api={api} title={title} questions={questions} onEnd={setResult} /> : (
            <>
              <LessonText title={title} body={body} />
              <button type="button" className="main" disabled={busy} onClick={start}>{t("Practice")}</button>
            </>
          )}
        </div>
      </main>
    </>
  );
}

function TheEnd({ title, result, onAgain }: { title: string; result: Result; onAgain: () => void }) {
  const { right, total, passed, state, next } = result;
  return (
    <main className="wrap">
      <title>{`${title} - LuckySwan`}</title>
      <div className="lesson the-end">
        <Lily state={state} />
        <h1>{!passed ? t("Almost there") : state === "known" ? t("Your flower is open") : t("You have a bud")}</h1>
        <p>{t("{title}: {n} of {all} right the first time.", { title, n: right, all: total })}</p>
        <p className="soft">
          {!passed ? t("You need 80% right. Read the lesson once more.") : state === "known" ? t("We ask you again in a few days, so you do not forget it.") : t("Do well again on another day and the flower opens.")}
        </p>
        <div className="the-end-buttons">
          {!passed && <button type="button" className="main" onClick={onAgain}>{t("Try again")}</button>}
          {passed && next && <Link className="button main" to={`/learn/${next}`}>{t("Next lesson")}</Link>}
          {passed && <button type="button" onClick={onAgain}>{t("Practice more")}</button>}
          <Link className="button" to="/learn">{t("All lessons")}</Link>
        </div>
      </div>
    </main>
  );
}
