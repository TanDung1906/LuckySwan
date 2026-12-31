import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { post } from "../../shared/api";
import { RunningDuckling } from "../../shared/components/Cygnet";
import { notify } from "../../shared/notify";
import { Example } from "./Example";
import { Lily } from "./Lily";
import { Practice } from "./Practice";
import type { LessonData, Question, Result } from "./types";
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
      .catch(() => setError("We could not load this lesson. Refresh to try again."));
  }, [api]);
  useEffect(() => { window.scrollTo(0, 0); }, [questions, result]);

  async function start() {
    setBusy(true);
    const { status, data } = await post<{ questions: Question[] }>(`${api}/start`, {});
    if (status === 200 && data) setQuestions(data.questions);
    else notify("We could not start the practice. Try again in a moment.", "error");
    setBusy(false);
  }

  if (missing) {
    return (
      <main className="wrap not-ready">
        <h1>This lesson is not ready yet</h1>
        <Link className="button main" to="/learn">All lessons</Link>
      </main>
    );
  }
  if (!lesson) return error ? <p className="wrap error" role="alert">{error}</p> : <div className="loading" role="status"><RunningDuckling />Loading the lesson...</div>;

  const { title, body } = lesson;
  if (result) return <TheEnd title={title} result={result} onAgain={() => { setResult(undefined); setQuestions(undefined); }} />;
  return (
    <>
      <title>{`${title} - LuckySwan`}</title>
      <div className="lesson-bar">
        <div className="wrap">
          <Link to="/learn">All lessons</Link>
          <ol>
            <li aria-current={questions ? undefined : "step"}>Learn</li>
            <li aria-current={questions ? "step" : undefined}>Practice</li>
          </ol>
        </div>
      </div>
      <main className="wrap">
        <div className={questions ? "lesson practicing" : "lesson"}>
          {questions ? <Practice api={api} title={title} questions={questions} onEnd={setResult} /> : (
            <>
              <h1>{title}</h1>
              <p lang="vi">{body.intro}</p>
              <div className="cards">
                {body.cards.map(({ word, note, examples }) => (
                  <div key={word}>
                    <h2>{word}</h2>
                    <p lang="vi">{note}</p>
                    {examples.map((example) => <Example key={example} text={example} />)}
                  </div>
                ))}
              </div>
              {body.details?.map(({ title: point, text, examples }) => (
                <section className="detail" key={point} lang="vi">
                  <h2>{point}</h2>
                  <p>{text}</p>
                  {examples?.map((example) => <Example key={example} text={example} />)}
                </section>
              ))}
              {body.mistakes && (
                <section className="detail" lang="vi">
                  <h2>Lỗi hay gặp</h2>
                  <ul className="mistakes">
                    {body.mistakes.map(({ wrong, right, why }) => (
                      <li key={wrong}><s lang="en">{wrong}</s><strong lang="en">{right}</strong><span>{why}</span></li>
                    ))}
                  </ul>
                </section>
              )}
              <p lang="vi"><strong>Khi làm bài:</strong> {body.tip}</p>
              <button type="button" className="main" disabled={busy} onClick={start}>Practice</button>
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
        <h1>{!passed ? "Almost there" : state === "known" ? "Your flower is open" : "You have a bud"}</h1>
        <p>{title}: {right} of {total} right the first time.</p>
        <p className="soft">
          {!passed ? "You need 80% right. Read the lesson once more." : state === "known" ? "We ask you again in a few days, so you do not forget it." : "Do well again on another day and the flower opens."}
        </p>
        <div className="the-end-buttons">
          {!passed && <button type="button" className="main" onClick={onAgain}>Try again</button>}
          {passed && next && <Link className="button main" to={`/learn/${next}`}>Next lesson</Link>}
          {passed && <button type="button" onClick={onAgain}>Practice more</button>}
          <Link className="button" to="/learn">All lessons</Link>
        </div>
      </div>
    </main>
  );
}
