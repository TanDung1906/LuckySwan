import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useOutletContext, useParams } from "react-router";
import { post } from "../../../shared/api";
import { notify } from "../../../shared/notify";
import { Countdown } from "../../../shared/components/Countdown";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { useAsk } from "../../../shared/components/use-ask";
import { AttemptResult } from "../components/AttemptResult";
import { ExamAudio } from "../components/ExamAudio";
import { ExamStop } from "../components/ExamStop";
import { SetView } from "../components/SetView";
import type { UserContext } from "../../../shared/user";
import type { AttemptData, Question } from "../types";
import { enterFullScreen, leaveFullScreen, type Reason, useBegun, useExamLock } from "../use-exam-lock";
import { findWarning, keepWarning, type Waiting } from "../waiting-warning";
import { t } from "../../../shared/language";
import "../tests.css";

/** Another attempt is another page, so nothing of the last one stays. */
export function Attempt() {
  const { attemptId = "" } = useParams();
  return <Work key={attemptId} id={attemptId} />;
}

/** What the learner did, and the number of the warning. It is empty until the server answers, and 0 when it does not count. */
type Warning = { reason: Reason | "closed"; count?: number; over?: boolean };
type Counted = { count: number; over: boolean };

/** This opening of the site. Another tab, another device and a refresh get another one. */
const page = `${Date.now()}-${Math.random()}`;
const later = (time: number) => new Promise((resolve) => setTimeout(resolve, time));

/** One half of an exam, or its result, one set of questions at a time. */
function Work({ id }: { id: string }) {
  const api = `/api/tests/attempts/${encodeURIComponent(id)}`;
  const navigate = useNavigate();
  const { user, setUser } = useOutletContext<UserContext>();
  const openLearn = useRef(() => {});
  openLearn.current = () => setUser({ ...user, testDone: true, canLearn: true });
  const [attempt, setAttempt] = useState<AttemptData>();
  const [at, setAt] = useState(0);
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState("");
  const [finishing, setFinishing] = useState(false);
  const [ask, popup] = useAsk();
  const [begun, setBegun] = useBegun();
  const [warning, setWarning] = useState<Warning>();
  const [blocked, setBlocked] = useState(false); // another page holds this exam
  const warned = useRef(false); // one warning at a time
  const saving = useRef<Promise<unknown>>(Promise.resolve()); // one answer at a time, so the last choice wins

  const block = useCallback(() => {
    setBlocked(true);
    setAttempt(undefined);
    setWarning(undefined);
    warned.current = false;
    setBegun(false);
    leaveFullScreen();
  }, [setBegun]);
  /** Every message of this page says which page it is. */
  const send = useCallback(async <T,>(path: string, body: object = {}) => {
    const reply = await post<T>(`${api}/${path}`, { ...body, page });
    if (reply.status === 423) block();
    return reply;
  }, [api, block]);

  const load = useCallback(async () => {
    try {
      const response = await fetch(`${api}?page=${page}`);
      if (response.status === 404) return setMissing(true);
      if (response.status === 423) return block();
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
  }, [api, block]);

  /** Sends a warning until the server has counted it. Until then the questions stay covered. */
  const count = useCallback(async (waiting: Waiting) => {
    warned.current = true;
    setWarning({ reason: waiting.reason });
    keepWarning(waiting);
    await saving.current;
    let reply = await send<Counted>("warn", waiting);
    while (reply.status === 0 || reply.status >= 500) {
      await later(3000);
      reply = await send<Counted>("warn", waiting);
    }
    if (reply.status === 423) return; // it is kept for the page that gets the exam back
    keepWarning(null);
    if (reply.data?.over) openLearn.current();
    if (reply.data?.over || reply.status === 409) await load();
    setWarning({ reason: waiting.reason, count: 0, ...(reply.status === 200 && reply.data) });
  }, [send, load]);

  /** Takes the exam for this page, then shows it. */
  const open = useCallback(async () => {
    const { status, data } = await send<{ closed: Counted | null }>("open");
    if (status === 423) return;
    if (status === 0 || status >= 500) return setError(t("We could not load this page. Refresh to try again."));
    setBlocked(false);
    if (data?.closed) {
      warned.current = true;
      setBegun(false);
      setWarning({ reason: "closed", ...data.closed });
      if (data.closed.over) openLearn.current();
    }
    const waiting = findWarning(id);
    if (waiting && status === 200) {
      setBegun(false);
      await count(waiting);
    }
    await load();
  }, [id, send, count, load, setBegun]);
  useEffect(() => void open(), [open]);

  const isRunning = attempt !== undefined && !attempt.done && !attempt.goesOn;
  useExamLock(isRunning && begun && !finishing, async (reason) => {
    if (!warned.current) await count({ id, reason, key: `${Date.now()}-${Math.random()}` });
  });
  // The server gives the exam to another page after 25 seconds without a word from this one.
  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(async () => { if ((await send("open")).status === 409 && !warned.current) await load(); }, 10_000);
    return () => clearInterval(timer);
  }, [isRunning, send, load]);
  const isCovered = !begun || warning !== undefined;
  useEffect(() => {
    if (!isRunning) return;
    const close = () => void navigator.sendBeacon(`${api}/close`, new Blob([JSON.stringify({ page, covered: isCovered })], { type: "application/json" }));
    window.addEventListener("pagehide", close);
    return () => window.removeEventListener("pagehide", close);
  }, [isRunning, isCovered, api]);
  const isDone = attempt?.done ?? missing;
  useEffect(() => { if (isDone) leaveFullScreen(); }, [isDone]);

  async function goBack() {
    if (isRunning && !document.fullscreenElement && !(await enterFullScreen())) return notify(t("The browser did not open the full screen. Try again."), "error");
    warned.current = false;
    setWarning(undefined);
    setBegun(true);
    if (!isRunning) window.scrollTo(0, 0);
  }

  if (missing) {
    return (
      <main className="wrap not-ready">
        <h1>{t("This test is not here any more")}</h1>
        <Link className="button main" to="/tests">{t("Back to tests")}</Link>
      </main>
    );
  }
  if (blocked) {
    return (
      <ExamStop title={t("Your test is open somewhere else")} action={t("Try again")} onAction={open} link={<Link className="button" to="/tests">{t("All tests")}</Link>}>
        <p>{t("One test, one screen. Close it on the other device or tab, then try again here.")}</p>
      </ExamStop>
    );
  }
  if (!attempt) return error ? <p className="wrap error" role="alert">{error}</p> : <div className="loading" role="status"><RunningDuckling />{t("Loading your questions...")}</div>;

  if (attempt.goesOn) return <Navigate to={`/tests/${attempt.otherId}`} replace />;

  const { sets, section, done } = attempt;
  const isListening = section === "listening";
  const cover = warning && <WarningStop warning={warning} done={done} onAction={goBack} />;
  if (!done && !begun) {
    if (cover) return cover; // the sound waits too
    return (
      <ExamStop title={isListening ? t("Your exam is waiting.") : t("Your Reading test is waiting")} action={t("Open the full screen")} onAction={goBack}>
        <p>{t("You stay on this screen until the end. If you leave it or use copy and paste, you get a warning. The third time your test is handed in.")}</p>
      </ExamStop>
    );
  }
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
      const { status } = await send("answer", { number, label });
      if (status === 423) return;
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
    const { status, data } = await send<{ next: string | null }>("finish");
    if (status === 200 && data?.next) {
      notify(t("Reading has started. You have 75 minutes."));
      return navigate(`/tests/${data.next}`, { replace: true });
    }
    if (status === 200) {
      notify(sure ? t("The time is over. Your test is handed in.") : t("Your test is handed in."));
      openLearn.current();
      await load();
      window.scrollTo(0, 0);
    } else if (status !== 423) setError(t("We could not reach LuckySwan. Your answers are safe. Try again."));
    setFinishing(false);
  }

  const look = (question: Question, index: number) =>
    [question.correct ? (question.chosen === question.correct ? "right" : "wrong") : question.chosen ? "answered" : "", index === at ? "here" : ""].join(" ");
  const state = (question: Question) =>
    question.correct ? (question.chosen === question.correct ? "right" : "wrong") : question.chosen ? "answered" : "no answer";

  return (
    <>
    {cover}
    <main className={done ? "wrap attempt" : "wrap attempt exam-on"} inert={warning !== undefined}>
      <title>{`${t("Test {number}", { number: attempt.number })} ${isListening ? "Listening" : "Reading"} - LuckySwan`}</title>
      {!warning && !done && popup}
      <div className="attempt-top">
        <div>
          {done && <Link className="button small" to="/tests">{t("All tests")}</Link>}
          <strong>{attempt.book} {t("Test {number}", { number: attempt.number })}, {isListening ? "Listening" : "Reading"}</strong>
        </div>
        {isListening && !done && (
          <ExamAudio
            sets={sets}
            files={api}
            start={at}
            onSet={(index) => {
              show(index);
              send("position", { number: sets[index].questions[0].number });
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
    </>
  );
}

/** Says what happened and what comes next. Without an answer from the server there is no way back to the questions. */
function WarningStop({ warning: { reason, count, over }, done, onAction }: { warning: Warning; done: boolean; onAction: () => void }) {
  const title = over ? t("Your test was handed in") : count ? t("Warning {n} of 2", { n: count }) : reason === "closed" ? t("You closed the test") : t("Stay on the test screen");
  const what = reason === "copy" ? t("You used copy or paste.") : reason === "closed" ? t("You closed the test and came back.") : t("You left the test screen.");
  const next = count === undefined ? t("There is no connection. This page goes on by itself when it is back.")
    : over ? t("It was the third time, so your test ended. What you answered is marked.")
    : count === 2 ? t("Next time your test is handed in at once.")
    : count === 0 && reason === "closed" ? t("This time it does not count. Next time it is a warning.")
    : t("The third time your test is handed in.");
  return (
    <ExamStop title={title} action={count === undefined ? undefined : done ? t("See the result") : t("Back to the test")} onAction={onAction}>
      <p>{what} {next}</p>
    </ExamStop>
  );
}
