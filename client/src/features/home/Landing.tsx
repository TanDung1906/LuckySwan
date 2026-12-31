import { useState } from "react";
import { Link } from "react-router";
import lake from "./assets/lake.svg";
import swanFamily from "./assets/swan-family.svg";
import "./landing.css";

/** The first page for people without an account. */
export function Landing() {
  return (
    <>
      <title>LuckySwan - Practice for TOEIC</title>
      <div className="lake hero">
        <img className="lake-scene" src={lake} alt="" />
        <div className="wrap">
          <main className="hero-text">
            <h1>Get ready for TOEIC, a little every day</h1>
            <p>Find your level, see your weak parts and practice them.</p>
            <Link className="button main" to="/signup">Create account</Link>
            <Link className="button" to="/about">About us</Link>
          </main>
          <div className="lake-swan"><img src={swanFamily} alt="" /></div>
        </div>
      </div>
      <div className="wrap landing">
        <TryQuestion />
        <section>
          <h2>How it works</h2>
          <ol className="path">
            <li><strong>Find your level</strong><span className="soft">One placement test with Listening and Reading.</span></li>
            <li><strong>Practice one part</strong><span className="soft">You see the right answer at once, like here.</span></li>
            <li><strong>Take a full exam</strong><span className="soft">With a clock, like on the real day.</span></li>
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
      <h2>Try one question</h2>
      <p className="try-text">The new coffee shop opens _____ Monday.</p>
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
            <p><strong className={chosen === right ? "success" : "error"}>{chosen === right ? "Right!" : `Not yet. The answer is “${right}”.`}</strong> We say “on” before a day: on Monday, on Friday.</p>
            <Link to="/signup">Create an account to go on</Link>
          </>
        )}
      </div>
    </section>
  );
}
