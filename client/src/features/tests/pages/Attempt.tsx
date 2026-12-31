import { type MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { post } from "../../../shared/api";
import { notify } from "../../../shared/notify";
import { Countdown } from "../../../shared/components/Countdown";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { useAsk } from "../../../shared/components/use-ask";
import { AttemptResult } from "../components/AttemptResult";
import { ExamAudio } from "../components/ExamAudio";
import { SetView } from "../components/SetView";
import { examQuestion, start } from "../start";
import type { AttemptData, Question, QuestionSet } from "../types";
import "../tests.css";

/** Another attempt is another page, so nothing of the last one stays. */
export function Attempt() {
  const { attemptId = "" } = useParams();
  return <Work key={attemptId} id={attemptId} />;
}

const saveFailed = "We could not save your answer. Check your connection and choose it again.";

/** Practice, an exam, or the result of one, one set of questions at a time. */
function Work({ id }: { id: string }) {
  const api = `/api/tests/attempts/${encodeURIComponent(id)}`;
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState<AttemptData>();
  const [at, setAt] = useState(0);
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState("");
  const [finishing, setFinishing] = useState(false);
  const [ask, popup] = useAsk();
  const saving = useRef<Promise<unknown>>(Promise.resolve()); // one answer at a time, so the last choice wins

  const load = useCallback(async () => {
    try {
      const response = await fetch(api);
      if (response.status === 404) return setMissing(true);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data: AttemptData = await response.json();
      const first = data.reached && !data.part
        ? data.sets.findIndex((set) => set.questions.some((question) => question.number === data.reached))
        : data.sets.findIndex((set) => set.questions.some((question) => !question.chosen));
      setAt(data.done ? 0 : Math.max(0, first));
      setAttempt(data);
      setError("");
    } catch {
      setError("We could not load this page. Refresh to try again.");
    }
  }, [api]);
  useEffect(() => void load(), [load]);

  if (missing) {
    return (
      <main className="wrap not-ready">
        <h1>This test is not here any more</h1>
        <Link className="button main" to="/tests">Back to tests</Link>
      </main>
    );
  }
  if (!attempt) return error ? <p className="wrap error" role="alert">{error}</p> : <div className="loading" role="status"><RunningDuckling />Loading your questions...</div>;

  const { sets, part, section, done } = attempt;
  const isExam = !part && !done;
  const isListeningExam = isExam && section === "listening";
  const set = sets[at];
  const waiting = sets.flatMap((one) => one.questions).filter((question) => !question.chosen).length;

  function show(index: number, number?: number) {
    setAt(index);
    // After the new questions are on the page.
    setTimeout(() => {
      const question = number && number !== sets[index].questions[0].number && document.getElementById(`question-${number}`);
      if (question) question.scrollIntoView({ block: "center" });
      else document.querySelector(".set")?.scrollIntoView({ block: "nearest" });
    });
  }

  const change = (number: number, next: (set: QuestionSet) => QuestionSet) =>
    setAttempt((now) => now && { ...now, sets: now.sets.map((one) => (one.questions.some((question) => question.number === number) ? next(one) : one)) });
  const setChosen = (number: number, chosen: string | null) =>
    change(number, (one) => ({ ...one, questions: one.questions.map((question) => (question.number === number ? { ...question, chosen } : question)) }));

  function choose(number: number, label: string) {
    const before = sets.flatMap((one) => one.questions).find((question) => question.number === number)!.chosen;
    setChosen(number, label);
    saving.current = saving.current.then(async () => {
      const { status, data } = await post<QuestionSet>(`${api}/answer`, { number, label });
      if (status === 200 && data) change(number, () => data);
      else if (status === 409) return load(); // another tab answered it, or the time is over
      else if (status !== 204) {
        setChosen(number, before);
        return setError(saveFailed);
      }
      setError("");
    });
  }

  async function finish(sure = false) {
    if (!sure && (waiting || isExam) && !(await ask({
      title: isExam ? "Hand in your exam?" : "Finish now?",
      text: waiting ? `${waiting} ${waiting === 1 ? "question has" : "questions have"} no answer.` : "Every question has an answer.",
      action: isExam ? "Hand in" : "Finish",
    }))) return;
    setFinishing(true);
    await saving.current;
    const { status } = await post(`${api}/finish`, {});
    if (status === 204) {
      notify(sure ? "The time is over. Your exam is handed in." : isExam ? "Your exam is handed in." : "Well done! Here is your result.");
      await load();
      window.scrollTo(0, 0);
    } else setError("We could not reach LuckySwan. Your answers are safe. Try again.");
    setFinishing(false);
  }

  async function leave(event: MouseEvent) {
    event.preventDefault();
    const text = section === "listening" ? "Your answers are saved. The sound goes on when you come back." : "Your answers are saved, but the clock does not stop.";
    if (await ask({ title: "Leave the exam?", text, action: "Leave" })) navigate(`/tests?skill=${section}`);
  }

  async function begin(testId: number, exam: "listening" | "reading" | null) {
    if (exam && !(await ask(examQuestion(exam)))) return;
    const page = await start(testId, exam ? null : part);
    if (page) navigate(page);
  }

  const look = (question: Question, index: number) =>
    [question.correct ? (question.chosen === question.correct ? "right" : "wrong") : question.chosen ? "answered" : "", index === at ? "here" : ""].join(" ");
  const state = (question: Question) =>
    question.correct ? (question.chosen === question.correct ? "right" : "wrong") : question.chosen ? "answered" : "no answer";

  return (
    <main className="wrap attempt">
      <title>{`Test ${attempt.number} ${part ?? section} - LuckySwan`}</title>
      {popup}
      <div className="attempt-top">
        <div>
          <Link to={`/tests?skill=${section}`} onClick={isExam ? leave : undefined}>All tests</Link>
          <strong>{attempt.book} Test {attempt.number}, {part ?? (section === "listening" ? "Listening" : "Reading")}</strong>
        </div>
        {isListeningExam && (
          <ExamAudio
            sets={sets}
            files={api}
            start={at}
            onSet={(index) => {
              show(index);
              post(`${api}/position`, { number: sets[index].questions[0].number });
            }}
          />
        )}
        {isExam && attempt.secondsLeft !== null && <Countdown seconds={attempt.secondsLeft} onEnd={() => finish(true)} />}
        {isExam && <button type="button" disabled={finishing} onClick={() => finish()}>Hand in</button>}
      </div>
      <p className="error" role="alert">{error}</p>
      {done && (
        <AttemptResult attempt={attempt}>
          {!part && section === "listening" && attempt.otherId && <button type="button" className="main" onClick={() => begin(attempt.otherId!, "reading")}>Go on to Reading</button>}
          <button type="button" className={part ? "main" : ""} onClick={() => begin(attempt.testId, part ? null : section)}>{part ? "Practice again" : "Take it again"}</button>
        </AttemptResult>
      )}
      <SetView key={at} set={set} files={api} controls={!isExam} locked={(chosen) => done || (part !== null && chosen !== null)} onChoose={choose} />
      <div className="attempt-buttons">
        {at > 0 && <button type="button" onClick={() => show(at - 1)}>Back</button>}
        {at < sets.length - 1 && <button type="button" className="main" onClick={() => show(at + 1)}>Next</button>}
        {at === sets.length - 1 && !done && !isExam && <button type="button" className="main" disabled={finishing} onClick={() => finish()}>See result</button>}
      </div>
      <nav className="numbers" aria-label="Questions">
        {sets.flatMap((one, index) => one.questions.map((question) => (
          <button key={question.number} type="button" className={look(question, index)} aria-label={`Question ${question.number}, ${state(question)}`} onClick={() => show(index, question.number)}>
            {question.number}
          </button>
        )))}
      </nav>
    </main>
  );
}
