import { useCallback, useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router";
import { post } from "../../shared/api";
import { notify } from "../../shared/notify";
import { RunningDuckling } from "../../shared/components/Cygnet";
import type { UserContext } from "../../shared/user";
import { TestIntro } from "./components/TestIntro";
import { TestPaper } from "./components/TestPaper";
import { TestResult } from "./components/TestResult";
import type { Placement } from "./types";
import "./placement-test.css";

export function PlacementTest() {
  const { user, setUser } = useOutletContext<UserContext>();
  const [placement, setPlacement] = useState<Placement>();
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/placement-test");
      if (response.status === 404) return setMissing(true);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      setPlacement(await response.json());
      setError("");
    } catch {
      setError("We could not load the test. Refresh to try again.");
    }
  }, []);
  useEffect(() => void load(), [load]);

  /** Moves the test on, then shows where it is now. */
  const go = useCallback(async (step: "start" | "reading" | "submit") => {
    const { status } = await post(`/api/placement-test/${step}`, {});
    // 409: another tab was faster. Loading again shows the right page.
    if (status !== 204 && status !== 409) {
      setError("We could not reach LuckySwan. Your answers are safe. Refresh the page to try again.");
      return;
    }
    if (status === 204) notify({ start: "The test has started. Good luck!", reading: "Reading has started. You have 75 minutes.", submit: "Your test is handed in." }[step]);
    if (step === "submit" && status === 204) setUser({ ...user, testDone: true });
    await load();
  }, [load, setUser, user]);

  return (
    <>
      <title>Placement test - LuckySwan</title>
      <p className="wrap error" role="alert">{error}</p>
      {missing && (
        <main className="wrap not-ready">
          <h1>There is no test here yet</h1>
          <p className="soft">{user.certificate ? `We are still preparing the ${user.certificate} test.` : "Choose a certificate first."}</p>
          <Link className="button main" to="/">Back to Today</Link>
        </main>
      )}
      {!placement && !missing && !error && <div className="loading" role="status"><RunningDuckling />Loading your test...</div>}
      {placement?.phase === "new" && <TestIntro placement={placement} onStart={() => go("start")} />}
      {(placement?.phase === "listening" || placement?.phase === "reading") && (
        <TestPaper key={placement.phase} placement={placement} onNext={() => go(placement.phase === "listening" ? "reading" : "submit")} />
      )}
      {placement?.result && <TestResult result={placement.result} />}
    </>
  );
}
