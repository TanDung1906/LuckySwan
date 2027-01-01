import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router";
import { post } from "../../../shared/api";
import { Cygnet, RunningDuckling } from "../../../shared/components/Cygnet";
import { Hatch } from "../../../shared/components/Egg";
import { useAsk } from "../../../shared/components/use-ask";
import { notify } from "../../../shared/notify";
import { levels } from "../../../shared/stages";
import type { UserContext } from "../../../shared/user";
import { SetView } from "../components/SetView";
import { hasCheck, type Progress } from "../main-way";
import { resumeAt } from "../resume";
import type { QuestionSet } from "../types";
import { showDay, t, tName } from "../../../shared/language";
import "../tests.css";

type Check = { id: string; done: boolean; sets: QuestionSet[] };
/** `passed` is empty when the test only found the level. */
type Blank = { blank: true; nextTry: string | null };
type Result = Check & { level: number; passed: boolean | null; lessons: { id: number; title: string }[] };

/** The short test that finds the level, and later opens the next one. It has no clock, and every sound can be played again, so a beginner can take their time. */
export function LevelCheck() {
  const [progress, setProgress] = useState<Progress>();
  const [error, setError] = useState("");
  const [check, setCheck] = useState<Check>();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/tests")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`Status ${response.status}`))))
      .then(setProgress)
      .catch(() => setError(t("We could not load the tests. Refresh to try again.")));
  }, []);

  async function begin() {
    setBusy(true);
    const { status, data } = await post<Check>("/api/tests/level/start", {});
    if (status === 200 && data) setCheck(data);
    else notify(status === 404 ? t("There are no tests here yet") : t("We could not open the test. Refresh the page and try again."), "error");
    setBusy(false);
  }
  if (error) return <p className="wrap error" role="alert">{error}</p>;
  if (!progress) return <div className="loading" role="status"><RunningDuckling />{t("Loading the tests...")}</div>;
  const { level, nextTry, checkIsOpen } = progress;
  const title = level ? t("Level-up test") : t("Find your starting level");
  if (check) return <Work key={check.id} check={check} title={title} />;
  if (!hasCheck(progress) || (nextTry && !checkIsOpen)) {
    return (
      <main className="wrap level-start">
        <title>{`${title} - LuckySwan`}</title>
        <Cygnet headphones />
        <h1>{title}</h1>
        <p>{hasCheck(progress) ? t("The next try opens on {date}.", { date: showDay(nextTry!) }) : t("Every level is open for you already.")}</p>
        <div className="attempt-buttons">
          <Link className="button main" to="/learn">{t("Go to Learn")}</Link>
          <Link className="button" to="/tests">{t("Other tests")}</Link>
        </div>
      </main>
    );
  }
  return (
    <main className="wrap level-start">
      <title>{`${title} - LuckySwan`}</title>
      <Cygnet headphones />
      <h1>{title}</h1>
      {level && <p>{t("Pass to open {next}. If you do not pass, you stay at {name}.", { name: t(levels[level - 1].name), next: t(levels[level].name) })}</p>}
      <p>{t("37 questions, 15 to 20 minutes: Listening first, then Reading.")}</p>
      <p>{t("Put on your headphones and find a quiet place.")} {t("You can play each sound again.")}</p>
      <p className="soft">{t("If you leave, your answers stay and you go on later. Not sure? Leave it empty.")} {t("You have 3 tries a day.")}</p>
      <div className="attempt-buttons">
        <button type="button" className="main" disabled={busy} onClick={begin}>{t("Start")}</button>
        <Link className="button" to="/tests">{t("Other tests")}</Link>
      </div>
    </main>
  );
}

function Work({ check: started, title }: { check: Check; title: string }) {
  const { user, setUser } = useOutletContext<UserContext>();
  const navigate = useNavigate();
  const [{ id, done, sets }, setCheck] = useState(started);
  const [result, setResult] = useState<Result>();
  const [at, setAt] = useState(() => resumeAt(started.sets));
  const [finishing, setFinishing] = useState(false);
  const [ask, popup] = useAsk();
  const saving = useRef<Promise<unknown>>(Promise.resolve()); // one answer at a time, so the last choice wins
  const api = `/api/tests/level/${id}`;
  const heard = sets.filter((set) => set.hasAudio);
  const set = sets[at];
  useEffect(() => { window.scrollTo(0, 0); }, [done]);

  const questions = sets.flatMap((one) => one.questions);
  const waiting = questions.filter((question) => !question.chosen).length;
  const isBlank = waiting === questions.length;
  const empty = t(waiting === 1 ? "1 question has no answer." : waiting ? "{n} questions have no answer." : "Every question has an answer.", { n: waiting });

  function choose(number: number, label: string) {
    const change = (chosen: string | null) => setCheck((now) => ({ ...now, sets: now.sets.map((one) => ({ ...one, questions: one.questions.map((question) => (question.number === number ? { ...question, chosen } : question)) })) }));
    const before = set.questions.find((question) => question.number === number)?.chosen ?? null;
    change(label);
    saving.current = saving.current.then(async () => {
      const { status } = await post(`${api}/answer`, { number, label });
      if (status === 204) return;
      change(before);
      notify(t("We could not save your answer. Check your connection and choose it again."), "error");
    });
  }
  async function finish() {
    if (!(await ask(isBlank
      ? { title: t("Hand in an empty paper?"), text: t("An empty paper is not marked. The first time you get a warning. The second time the test closes for 3 days."), action: t("Hand in") }
      : { title: t("Hand in your test?"), text: empty, action: t("Hand in") }))) return;
    setFinishing(true);
    await saving.current;
    const { status, data } = await post<Result | Blank>(`${api}/finish`, {});
    if (data && "blank" in data) {
      notify(t("Your paper was empty, so we did not mark it. The bell at the top tells you more."), "error");
      return navigate("/tests");
    }
    if (status === 200 && data) {
      setCheck(data);
      setResult(data);
      setAt(0);
      setUser({ ...user, testDone: true, canLearn: true });
    } else notify(t("We could not reach LuckySwan. Your answers are safe. Try again."), "error");
    setFinishing(false);
  }
  async function leave(event: MouseEvent) {
    event.preventDefault();
    if (await ask({ title: t("Leave the test?"), text: t("Your answers are saved. You go on where you stopped."), action: t("Leave") })) navigate("/tests");
  }
  const right = (list: QuestionSet[]) => {
    const questions = list.flatMap((one) => one.questions);
    return t("{n} of {all}", { n: questions.filter((question) => question.chosen === question.correct).length, all: questions.length });
  };
  const look = (chosen: string | null, correct: string | null) => (correct ? (chosen === correct ? "right" : "wrong") : chosen ? "answered" : "no answer");

  return (
    <main className="wrap attempt">
      <title>{`${title} - LuckySwan`}</title>
      {popup}
      {result ? (
        <section className="level-result">
          <Hatch />
          <div>
            <h1 ref={(title) => title?.focus({ preventScroll: true })} tabIndex={-1}>{t(result.passed ? "Level up! You are at {name} now." : result.passed === false ? "Not yet. You stay at {name}." : "Your level: {name}", { name: t(levels[result.level - 1].name) })}</h1>
            <p>Listening {right(heard)}, Reading {right(sets.slice(heard.length))}</p>
            {result.lessons.length > 0 ? (
              <>
                <p>{t("Learn these first:")}</p>
                <div className="again">{result.lessons.map((lesson) => <Link key={lesson.id} className="button small" to={`/learn/${lesson.id}`}>{tName(lesson.title)}</Link>)}</div>
              </>
            ) : result.passed !== false && <p className="soft">{t("Learn now starts at this level.")}</p>}
            <div className="attempt-buttons">
              <Link className="button main" to="/learn">{t("Go to Learn")}</Link>
              <Link className="button" to="/tests">{t("All tests")}</Link>
            </div>
          </div>
        </section>
      ) : (
        <div className="attempt-top">
          <div>
            <Link className="button small" to="/tests" onClick={leave}>{t("Leave")}</Link>
            <strong>{title}, {set.hasAudio ? "Listening" : "Reading"}</strong>
          </div>
          <button type="button" disabled={finishing} onClick={finish}>{t("Hand in")}</button>
        </div>
      )}
      <SetView key={at} set={set} files={api} controls locked={done} onChoose={choose} />
      <div className="attempt-buttons">
        {at > 0 && <button type="button" onClick={() => setAt(at - 1)}>{t("Back")}</button>}
        {at < sets.length - 1 && <button type="button" className="main" onClick={() => setAt(at + 1)}>{t("Next")}</button>}
      </div>
      <nav className="numbers" aria-label={t("Questions")}>
        {sets.flatMap((one, index) => one.questions.map(({ number, chosen, correct }) => (
          <button key={number} type="button" className={`${look(chosen, correct)}${index === at ? " here" : ""}`} aria-label={`${t("Question {number}", { number })}, ${t(look(chosen, correct))}`} onClick={() => setAt(index)}>{number}</button>
        )))}
      </nav>
    </main>
  );
}
