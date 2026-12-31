import { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { useAsk } from "../../../shared/components/use-ask";
import type { Score } from "../../../shared/today";
import type { UserContext } from "../../../shared/user";
import { start, startQuestion } from "../start";
import type { Open } from "../types";
import { getLanguage, t } from "../../../shared/language";
import "../tests.css";

/** One button for a whole exam. The papers are drawn by chance, so every test is another one. */
export function Tests() {
  const { user } = useOutletContext<UserContext>();
  const navigate = useNavigate();
  const [data, setData] = useState<{ ready: boolean; open: Open | null; scores: Score[] }>();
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
    const page = await start(open !== null);
    if (page) navigate(page);
    setBusy(false);
  }

  if (error) return <p className="wrap error" role="alert">{error}</p>;
  if (!data) return <div className="loading" role="status"><RunningDuckling />{t("Loading the tests...")}</div>;
  const { ready, open, scores } = data;
  if (!ready) {
    return (
      <main className="wrap not-ready">
        <title>{`${t("Tests")} - LuckySwan`}</title>
        <h1>{t("There are no tests here yet")}</h1>
        <p className="soft">{user.certificate ? t("We are still preparing the {certificate} tests.", { certificate: user.certificate }) : t("Choose a certificate first.")}</p>
        <Link className="button main" to="/">{t("Back to Today")}</Link>
      </main>
    );
  }
  return (
    <main className="wrap tests">
      <title>{`${t("Tests")} - LuckySwan`}</title>
      {popup}
      <h1>{user.canLearn ? t("How good are you now?") : t("Find your {certificate} level", { certificate: user.certificate! })}</h1>
      <p className="soft tests-lead">{t("A full test, like on the real day.")} {user.canLearn ? t("You get another one each time.") : t("Then we know where you start.")} {t("Put on your headphones and find a quiet place.")}</p>
      <dl className="tests-halves">
        <div><dt>Listening</dt><dd>{t("100 questions, about 45 minutes. Each sound plays once.")}</dd></div>
        <div><dt>Reading</dt><dd>{t("100 questions, 75 minutes. It starts right after Listening.")}</dd></div>
      </dl>
      <button type="button" className="main tests-start" disabled={busy} onClick={() => begin(open)}>{open ? t("Continue") : user.canLearn ? t("Test me") : t("Start the test")}</button>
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
