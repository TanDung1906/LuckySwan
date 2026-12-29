import { Link } from "react-router";

export function NotReady() {
  return (
    <main className="wrap not-ready">
      <title>Not ready yet - LuckySwan</title>
      <h1>This page is not ready yet</h1>
      <p className="soft">We are still building it.</p>
      <Link className="button" to="/">Back to Today</Link>
    </main>
  );
}
