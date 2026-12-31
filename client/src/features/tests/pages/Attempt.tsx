import { type MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useOutletContext, useParams } from "react-router";
import { post } from "../../../shared/api";
import { notify } from "../../../shared/notify";
import { Countdown } from "../../../shared/components/Countdown";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { useAsk } from "../../../shared/components/use-ask";
import { AttemptResult } from "../components/AttemptResult";
import { ExamAudio } from "../components/ExamAudio";
import { SetView } from "../components/SetView";
import type { UserContext } from "../../../shared/user";
import type { AttemptData, Question } from "../types";
import { t } from "../../../shared/language";
import "../tests.css";

/** Another attempt is another page, so nothing of the last one stays. */
export function Attempt() {
  const { attemptId = "" } = useParams();
  return <Work key={attemptId} id={attemptId} />;
}

/** One half of an exam, or its result, one set of questions at a time. */
function Work({ id }: { id: string }) {
  const api = `/api/tests/attempts/${encodeURIComponent(id)}`;
  const navigate = useNavigate();
  const { user, setUser } = useOutletContext<UserContext>();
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
      const first = data.reached
        ? data.sets.findIndex((set) => set.questions.some((question) => question.number === data.reached))
        : data.sets.findIndex((set) => set.questions.some((question) => !question.chosen));
      setAt(data.done ? 0 : Math.max(0, first));
      setAttempt(data);
      setError("");
    } catch {
      setError(t("We could not load this page. Refresh to try again."));
    }
  }, [api]);
  useEffect(() => void load(), [load]);

  if (missing) {
    return (
      <main className="wrap not-ready">
        <h1>{t("This test is not here any more")}</h1>
        <Link className="button main" to="/tests">{t("Back to tests")}</Link>
      </main>
    );
  }
  if (!attempt) return error ? <p className="wrap error" role="alert">{error}</p> : <div className="loading" role="status"><RunningDuckling />{t("Loading your questions...")}</div>;

  if (attempt.goesOn) return <Navigate to={`/tests/${attempt.otherId}`} replace />;

  const { sets, section, done } = attempt;
  const isListening = section === "listening";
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

  const setChosen = (number: number, chosen: string | null) =>
    setAttempt((now) => now && { ...now, sets: now.sets.map((one) => ({ ...one, questions: one.questions.map((question) => (question.number === number ? { ...question, chosen } : question)) })) });

  function choose(number: number, label: string) {
    const before = sets.flatMap((one) => one.questions).find((question) => question.number === number)!.chosen;
    setChosen(number, label);
    saving.current = saving.current.then(async () => {
      const { status } = await post(`${api}/answer`, { number, label });
      if (status === 409) return load(); // the time is over
      if (status !== 204) {
        setChosen(number, before);
        return setError(t("We could not save your answer. Check your connection and choose it again."));
      }
      setError("");
    });
  }

  async function finish(sure = false) {
    if (!sure && !(await ask({
      title: isListening ? t("Go to Reading?") : t("Hand in your test?"),
      text: `${t(waiting === 1 ? "1 question has no answer." : waiting ? "{n} questions have no answer." : "Every question has an answer.", { n: waiting })}${isListening ? ` ${t("You cannot come back to Listening.")}` : ""}`,
      action: isListening ? t("Start Reading") : t("Hand in"),
    }))) return;
    setFinishing(true);
    await saving.current;
    const { status, data } = await post<{ next: string | null }>(`${api}/finish`, {});
    if (status === 200 && data?.next) {
      notify(t("Reading has started. You have 75 minutes."));
      return navigate(`/tests/${data.next}`, { replace: true });
    }
    if (status === 200) {
      notify(sure ? t("The time is over. Your test is handed in.") : t("Your test is handed in."));
      setUser({ ...user, testDone: true, canLearn: true });
      await load();
      window.scrollTo(0, 0);
    } else setError(t("We could not reach LuckySwan. Your answers are safe. Try again."));
    setFinishing(false);
  }

  async function leave(event: MouseEvent) {
    event.preventDefault();
    const text = isListening ? t("Your answers are saved. The sound goes on when you come back.") : t("Your answers are saved, but the clock does not stop.");
    if (await ask({ title: t("Leave the test?"), text, action: t("Leave") })) navigate("/tests");
  }

  const look = (question: Question, index: number) =>
    [question.correct ? (question.chosen === question.correct ? "right" : "wrong") : question.chosen ? "answered" : "", index === at ? "here" : ""].join(" ");
  const state = (question: Question) =>
    question.correct ? (question.chosen === question.correct ? "right" : "wrong") : question.chosen ? "answered" : "no answer";

  return (
    <main className="wrap attempt">
      <title>{`${t("Test {number}", { number: attempt.number })} ${isListening ? "Listening" : "Reading"} - LuckySwan`}</title>
      {popup}
      <div className="attempt-top">
        <div>
          <Link className="button small" to="/tests" onClick={done ? undefined : leave}>{done ? t("All tests") : t("Leave")}</Link>
          <strong>{attempt.book} {t("Test {number}", { number: attempt.number })}, {isListening ? "Listening" : "Reading"}</strong>
        </div>
        {isListening && !done && (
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
        {!done && attempt.secondsLeft !== null && <Countdown seconds={attempt.secondsLeft} onEnd={() => finish(true)} />}
        {!done && <button type="button" disabled={finishing} onClick={() => finish()}>{isListening ? t("Go to Reading") : t("Hand in")}</button>}
      </div>
      <p className="error" role="alert">{error}</p>
      {done && attempt.score && (
        <AttemptResult attempt={attempt} score={attempt.score}>
          <Link className="button main" to="/">{t("Back to Today")}</Link>
          {attempt.otherId && <Link className="button" to={`/tests/${attempt.otherId}`}>{isListening ? t("See Reading") : t("See Listening")}</Link>}
        </AttemptResult>
      )}
      <SetView key={at} set={set} files={api} controls={done} locked={done} onChoose={choose} />
      <div className="attempt-buttons">
        {at > 0 && <button type="button" onClick={() => show(at - 1)}>{t("Back")}</button>}
        {at < sets.length - 1 && <button type="button" className="main" onClick={() => show(at + 1)}>{t("Next")}</button>}
      </div>
      <nav className="numbers" aria-label={t("Questions")}>
        {sets.flatMap((one, index) => one.questions.map((question) => (
          <button key={question.number} type="button" className={look(question, index)} aria-label={`${t("Question {number}", { number: question.number })}, ${t(state(question))}`} onClick={() => show(index, question.number)}>
            {question.number}
          </button>
        )))}
      </nav>
    </main>
  );
}
