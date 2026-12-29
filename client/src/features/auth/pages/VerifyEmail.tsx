import { type FormEvent, useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { post } from "../../../shared/api";
import scene from "../assets/signup-scene.svg";
import { type CodeReply, formatTime, toVerifyState, type VerifyState } from "../code-status";
import { AuthLayout } from "../components/AuthLayout";
import { CodeField } from "../components/CodeField";

const incomplete = "Enter all 6 digits.";

export function VerifyEmail() {
  const navigate = useNavigate();
  const state: VerifyState | null = useLocation().state;
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!state?.expiresAt) return <Navigate to="/login" replace />;

  const { email, expiresAt, resendAt, sendsLeft } = state;
  const expiresIn = Math.max(0, Math.ceil((expiresAt - now) / 1000));
  const resendIn = Math.max(0, Math.ceil((resendAt - now) / 1000));
  const neverSent = sendsLeft === 3; // the first email failed
  const locked = sendsLeft <= 0 && resendIn > 0;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (code.length < 6) {
      setError(incomplete);
      return;
    }

    setError("");
    setMessage("");
    setSending(true);
    const { status } = await post("/api/auth/verify-email", { email, code });
    setSending(false);

    if (status === 200) navigate("/", { replace: true });
    else if (status === 400) {
      setCode("");
      setError("This code is wrong or no longer works. Use the code in the newest email.");
    } else if (status === 429) {
      setCode("");
      setError("Too many wrong tries. This code is blocked. Send a new one when the time runs out.");
    } else setError("We could not check your code. Try again in a moment.");
  }

  function handleCode(next: string) {
    setCode(next);
    // Keep "enter all 6 digits" until there are 6. Any other error is about the old code.
    if (error !== incomplete || next.length === 6) setError("");
  }

  async function sendAgain() {
    if (sending) return;

    setError("");
    setMessage("");
    setSending(true);
    const { status, data } = await post<CodeReply>("/api/auth/resend-code", { email });
    setSending(false);

    if (status !== 200 || !data) {
      setError("We could not send a new code. Try again in a moment.");
      return;
    }
    const next = toVerifyState(email, data);
    setNow(Date.now());
    navigate("/verify", { replace: true, state: next });
    if (data.code.expiresIn === 0) setError("We could not send a new code. Try again in a moment.");
    else setMessage("Check your email for the newest code.");
  }

  return (
    <AuthLayout title="Check your email" scene={scene}>
      <p className="soft">{neverSent ? "We could not send a code to" : "We sent a 6-digit code to"} {email}.</p>
      <form onSubmit={handleSubmit} noValidate>
        <CodeField value={code} onChange={handleCode} error={error || undefined} />
        <p className={expiresIn > 0 ? "" : "error"}>
          {neverSent ? "Send a new code to try again." : expiresIn > 0 ? <>Code expires in <strong className="time">{formatTime(expiresIn)}</strong></> : "Your code has expired. Send a new one when you are ready."}
        </p>
        <button className="main">Confirm email</button>
      </form>
      <button type="button" onClick={sendAgain} disabled={resendIn > 0}>
        Send a new code{resendIn > 0 && !locked && <span className="time"> in {formatTime(resendIn)}</span>}
      </button>
      <p className="soft note">
        {locked
          ? "You have used all 3 codes. Sending is locked for 24 hours."
          : sendsLeft > 0 && `You can send ${sendsLeft} more ${sendsLeft === 1 ? "code" : "codes"}.`}
      </p>
      <p className="success" role="status">{message}</p>
      <p className="switch">
        Wrong email? <Link to="/signup">Create another account</Link>
      </p>
    </AuthLayout>
  );
}
