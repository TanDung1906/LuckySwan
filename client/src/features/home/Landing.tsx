import { useState } from "react";
import { Link } from "react-router";
import lake from "../../shared/assets/lake.svg";
import lotus from "./assets/lotus.svg";
import swanFamily from "../../shared/assets/swan-family.svg";
import { t } from "../../shared/language";
import "./landing.css";

/** The first page for people without an account. */
export function Landing() {
  return (
    <>
      <title>{`LuckySwan - ${t("Practice for English exams")}`}</title>
      <div className="lake hero">
        <img className="lake-scene" src={lake} alt="" />
        <img className="lake-lotus" src={lotus} alt="" />
        <div className="wrap">
          <main className="hero-text">
            <h1>{t("Get ready for your English exam, a little every day")}</h1>
            <p>{t("Find your level, see your weak parts and practice them.")}</p>
            <Link className="button main" to="/signup">{t("Create account")}</Link>
            <Link className="button" to="/about">{t("About us")}</Link>
          </main>
          <div className="lake-swan"><img src={swanFamily} alt="" /></div>
        </div>
      </div>
      <div className="wrap landing">
        <TryQuestion />
        <section>
          <h2>{t("How it works")}</h2>
          <ol className="path">
            <li><strong>{t("Find your level")}</strong><span className="soft">{t("A short test with Listening and Reading.")}</span></li>
            <li><strong>{t("Learn a little every day")}</strong><span className="soft">{t("One topic of words and one lesson. You see the right answer at once, like here.")}</span></li>
            <li><strong>{t("Test yourself again")}</strong><span className="soft">{t("With a clock, like on the real day.")}</span></li>
          </ol>
        </section>
      </div>
    </>
  );
}

const choices = ["in", "on", "at", "by"];
const right = "on";

/** One question in the style of Part 5. We wrote it ourselves, so it can stand on a public page. */
function TryQuestion() {
  const [chosen, setChosen] = useState<string>();
  return (
    <section>
      <h2>{t("Try one question")}</h2>
      <p className="try-text" lang="en">The new coffee shop opens _____ Monday.</p>
      <div className="try">
        {choices.map((choice, index) => (
          <button
            key={choice}
            type="button"
            className={!chosen ? "" : choice === right ? "right" : choice === chosen ? "wrong" : ""}
            disabled={Boolean(chosen)}
            onClick={() => setChosen(choice)}
          >
            <span>{"ABCD"[index]}</span>{choice}
          </button>
        ))}
      </div>
      <div role="status">
        {chosen && (
          <>
            <p><strong className={chosen === right ? "success" : "error"}>{chosen === right ? t("Right!") : t("Not yet. The answer is “{word}”.", { word: right })}</strong> {t("We say “on” before a day: on Monday, on Friday.")}</p>
            <Link className="button main small" to="/signup">{t("Create an account to go on")}</Link>
          </>
        )}
      </div>
    </section>
  );
}
