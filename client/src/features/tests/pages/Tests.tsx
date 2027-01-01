import { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router";
import { Cygnet, RunningDuckling } from "../../../shared/components/Cygnet";
import { useAsk } from "../../../shared/components/use-ask";
import { nextStop } from "../../../shared/marks";
import { skipTest } from "../../../shared/skip-test";
import { levels } from "../../../shared/stages";
import type { Score } from "../../../shared/today";
import type { UserContext } from "../../../shared/user";
import { hasCheck, mainWay, type Progress } from "../main-way";
import { start, startQuestion } from "../start";
import { enterFullScreen, leaveFullScreen } from "../use-exam-lock";
import type { Open } from "../types";
import { getLanguage, showDay, t } from "../../../shared/language";
import "../tests.css";

type Data = Progress & { scores: Score[] };

/** Three ways to test yourself, from light to heavy, and the points so far. */
export function Tests() {
  const { user, setUser } = useOutletContext<UserContext>();
  const navigate = useNavigate();
  const [data, setData] = useState<Data>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ask, popup] = useAsk();

  useEffect(() => {
    fetch("/api/tests")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`Status ${response.status}`))))
      .then(setData)
      .catch(() => setError(t("We could not load the tests. Refresh to try again.")));
  }, []);

  async function begin(open: Open | null) {
    if (!(await ask(startQuestion(open)))) return;
    setBusy(true);
    await enterFullScreen(); // the click still counts here; when it is refused, the exam page asks again
    const page = await start(open !== null);
    if (page) navigate(page);
    else leaveFullScreen();
    setBusy(false);
  }

  async function startLearning() {
    if (!user.canLearn) {
      if (!(await skipTest(ask))) return;
      setUser({ ...user, canLearn: true });
    }
    navigate("/today");
  }

  if (error) return <p className="wrap error" role="alert">{error}</p>;
  if (!data) return <div className="loading" role="status"><RunningDuckling />{t("Loading the tests...")}</div>;
  const { ready, learned, level, nextTry, open, checkIsOpen, scores } = data;
  const main = mainWay(data);
  if (!user.certificate) {
    return (
      <main className="wrap not-ready">
        <title>{`${t("Tests")} - LuckySwan`}</title>
        <h1>{t("There are no tests here yet")}</h1>
        <p className="soft">{t("Choose a certificate first.")}</p>
        <Link className="button main" to="/">{t("Back to Today")}</Link>
      </main>
    );
  }
  const notReady = <p className="soft">{t("We are still preparing the {certificate} tests.", { certificate: user.certificate })}</p>;
  // It comes first until there is a level, because nothing else is open then.
  const check = hasCheck(data) && (
    <li>
      <div>
        <h2>{level ? t("Level-up test") : t("Find your starting level")}</h2>
        <p>
          {level ? t("You are at {name}. Ready for {next}?", { name: t(levels[level - 1].name), next: t(levels[level].name) }) : t("New here? 15 to 20 minutes.")}
          {nextTry && !checkIsOpen && ` ${t("The next try opens on {date}.", { date: showDay(nextTry) })}`}
        </p>
      </div>
      {!ready ? notReady : nextTry && !checkIsOpen
        ? <button type="button" disabled>{t("Try to level up")}</button>
        : <Link className={main === "check" ? "button main" : "button"} to="/tests/level">{checkIsOpen ? t("Continue") : level ? t("Try to level up") : t("Check my level")}</Link>}
    </li>
  );
  return (
    <main className="wrap tests">
      <title>{`${t("Tests")} - LuckySwan`}</title>
      {popup}
      <h1>{t("How good are you now?")}</h1>
      <div className="tests-body">
        <ol className="ways">
          {level === null && check}
          <li>
            <div>
              <h2>{t("Test what you learned")}</h2>
              <p>{learned ? t("Pick the parts you learned and get a short test.") : t("Finish one lesson to unlock short tests.")}</p>
            </div>
            {learned ? <Link className={main === "review" ? "button main" : "button"} to="/tests/review">{t("Choose parts")}</Link> : <button type="button" className={main === "lesson" ? "main" : ""} onClick={startLearning}>{t("Start first lesson")}</button>}
          </li>
          {level !== null && check}
          <li>
            <div>
              <h2>{t("Full practice test")}</h2>
              <p>{t("200 questions, about 2 hours, like on the real day.")}</p>
            </div>
            {ready ? <button type="button" className={main === "full" ? "main" : ""} disabled={busy} onClick={() => begin(open)}>{open ? t("Continue") : t("Start the exam")}</button> : notReady}
            <dl className="time-line">
              <div><dt>Listening</dt><dd>{t("{n} minutes", { n: 45 })}</dd></div>
              <div><dt>Reading</dt><dd>{t("{n} minutes", { n: 75 })}</dd></div>
            </dl>
            <p className="soft leave-rule">{t("Full screen until the end. Leaving it or copying gives a warning, and the third time your test is handed in.")}</p>
          </li>
        </ol>
        <Points scores={scores} level={level} />
      </div>
      {scores.length > 0 && (
        <section className="scores">
          <h2>{t("Your results")}</h2>
          <ol>
            {scores.map(({ id, at, listening, reading }) => (
              <li key={id}>
                <Link to={`/tests/${id}`}>
                  <time dateTime={at}>{new Date(at).toLocaleDateString(getLanguage() === "vi" ? "vi-VN" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
                  <span className="soft">Listening {listening}</span><span className="soft">Reading {reading}</span><strong>{listening + reading}</strong>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main>
  );
}

/** The points of full tests, the last one first. Before that, the level, or where to begin. */
function Points({ scores, level }: { scores: Score[]; level: number | null }) {
  const totals = scores.map(({ listening, reading }) => listening + reading);
  const best = Math.max(...totals);
  const stop = nextStop(best);
  return (
    <aside className="points">
      <Cygnet headphones />
      {scores.length === 0 ? <p>{level ? t("Your level: {name}", { name: t(levels[level - 1].name) }) : t("Not sure where to start? Find your starting level.")}</p> : (
        <>
          <h2>{t("Estimated score")}</h2>
          <dl>
            <div><dt>{t("Latest")}</dt><dd>{totals[0]}</dd></div>
            <div><dt>{t("Highest")}</dt><dd>{best}</dd></div>
          </dl>
          {stop && <p>{t("{n} more points to the lily pad {stop}.", { n: stop - best, stop })}</p>}
        </>
      )}
    </aside>
  );
}
