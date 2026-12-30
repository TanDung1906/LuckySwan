import { Link } from "react-router";
import type { Result } from "../types";

export function TestResult({ result }: { result: Result }) {
  const { parts, listening, reading } = result;
  const share = (part: Result["parts"][number]) => part.correct / part.total;
  const weakest = Math.min(...parts.map(share));

  return (
    <main className="wrap test-result">
      <section>
        <h1>Your TOEIC level is about {listening + reading}</h1>
        <p className="soft">Out of 990. This is our estimate, not an official score.</p>
        <dl>
          <div><dt>Listening</dt><dd>{listening}</dd></div>
          <div><dt>Reading</dt><dd>{reading}</dd></div>
        </dl>
        <Link className="button main" to="/">Back to Today</Link>
      </section>
      <section>
        <h2>Correct answers</h2>
        <ul>
          {parts.map((part) => (
            <li key={part.name} className={share(part) === weakest && weakest < 1 ? "weak" : ""}>
              <span>{part.name}{share(part) === weakest && weakest < 1 && ", practice this first"}</span>
              <span>{part.correct} of {part.total}</span>
              <span className="bar" aria-hidden="true"><i style={{ width: `${share(part) * 100}%` }} /></span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
