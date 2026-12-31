import { Link } from "react-router";
import { DucklingFromSide } from "../../shared/components/Cygnet";
import "./info.css";

export function About() {
  return (
    <main className="wrap info">
      <title>About us - LuckySwan</title>
      <h1>About us</h1>
      <p className="lead">LuckySwan helps you get ready for TOEIC, a little every day.</p>
      <svg className="info-duck" viewBox="-4 -24 84 82" aria-hidden="true"><DucklingFromSide /></svg>
      <h2>Why we made it</h2>
      <p>LuckySwan began as the personal project of one developer in Vietnam, who wanted to learn code and English at the same time. Most practice sites gave a score and stopped there. We wanted a place that also shows which parts are weak and what to do next.</p>
      <h2>Why a swan</h2>
      <p>Everyone starts as a duckling. Ours already wears a swan ring and keeps swimming. With enough small days, it will be a swan too.</p>
      <h2>What you can do now</h2>
      <ul>
        <li>Take a placement test to find your level.</li>
        <li>Practice one part at a time and see each answer at once.</li>
        <li>Take a Listening or Reading exam with a clock, like on the real day.</li>
      </ul>
      <h2>What comes later</h2>
      <p>A goal with a date, daily practice for your weak parts, speaking with the duckling, and IELTS.</p>
      <p><Link className="button main" to="/tests">See the tests</Link></p>
    </main>
  );
}
