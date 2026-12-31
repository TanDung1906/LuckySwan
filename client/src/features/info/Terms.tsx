import "./info.css";

/** shortcut: plain house rules, let someone who knows the law read them before the site opens to everyone */
export function Terms() {
  return (
    <main className="wrap info">
      <title>Terms - LuckySwan</title>
      <h1>Terms</h1>
      <p className="lead">A few simple rules for using LuckySwan.</p>
      <h2>Your account</h2>
      <p>Use your own email and keep your password to yourself. One account is for one person.</p>
      <h2>Fair use</h2>
      <ul>
        <li>Use the tests for your own study. Do not copy them, sell them or put them on other sites.</li>
        <li>Do not try to break the site or open other people’s accounts.</li>
        <li>We can block an account that breaks these rules.</li>
      </ul>
      <h2>Scores</h2>
      <p>Our scores are estimates. We cannot promise that you will get the same score in a real test.</p>
      <h2>The site</h2>
      <p>We are still building LuckySwan. Pages can change, and the site can be closed for a while when we repair it.</p>
      <h2>TOEIC</h2>
      <p>TOEIC is a trademark of ETS. LuckySwan is not affiliated with ETS, and ETS has not checked or approved this site.</p>
    </main>
  );
}
