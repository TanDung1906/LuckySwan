import { Link } from "react-router";
import "./info.css";

export function Help() {
  return (
    <main className="wrap info">
      <title>Help - LuckySwan</title>
      <h1>Help</h1>
      <p className="lead">Short answers to common questions.</p>
      <details>
        <summary>Is my score an official TOEIC score?</summary>
        <p>No. It is our estimate from your correct answers. Only a real TOEIC test gives you an official score.</p>
      </details>
      <details>
        <summary>What do the flowers in Learn mean?</summary>
        <p>A leaf is a new lesson. Get 80% right and it grows a bud. Do well again on another day and the flower opens: now you know it. Later we ask you again, so you do not forget.</p>
      </details>
      <details>
        <summary>What is the difference between a part and an exam?</summary>
        <p>A part has no clock and shows you each answer at once. An exam has a clock and shows the answers only at the end.</p>
      </details>
      <details>
        <summary>I closed the page during an exam. Is my work lost?</summary>
        <p>No. Every answer is saved at once. Open <Link to="/tests">Tests</Link> and go on. The clock of an exam does not stop while you are away.</p>
      </details>
      <details>
        <summary>Can I take the placement test again?</summary>
        <p>No, you can take it once. You can take the exams in Tests as often as you like.</p>
      </details>
      <details>
        <summary>The code did not come to my email.</summary>
        <p>Look in your spam folder. A code works for 3 minutes, then you can ask for a new one. After 3 codes you wait 24 hours.</p>
      </details>
      <details>
        <summary>I forgot my password.</summary>
        <p>Go to <Link to="/forgot-password">Forgot your password?</Link> We send a code to your email, and then you choose a new password.</p>
      </details>
      <p className="more">Did not find your answer? <Link to="/contact">Write to us</Link></p>
    </main>
  );
}
