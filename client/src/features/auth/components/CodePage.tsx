import { type FormEvent, type ReactNode, useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { post } from "../../../shared/api";
import { notify } from "../../../shared/notify";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import scene from "../assets/signup-scene.svg?raw";
import { type CodeReply, formatTime, toVerifyState, type VerifyState } from "../code-status";
import { AuthLayout } from "./AuthLayout";
import { CodeField } from "./CodeField";
import { t } from "../../../shared/language";

const incomplete = () => t("Enter all 6 digits.");

type Props = {
  title: string;
  /** Where to go when the page is opened without asking for a code first. */
  startPage: string;
  submitTo: string;
  resendTo: string;
  button: string;
  busyButton: string;
  done: string; // the news when the code was right
  /** Fields below the code, and how to check and send them. */
  children?: ReactNode;
  checkFields?: (event: FormEvent<HTMLFormElement>) => boolean;
  fieldValues?: Record<string, string>;
  footer: ReactNode;
};

/** A page that asks for the emailed code, with the countdown and the button for a new code. */
export function CodePage({ title, startPage, submitTo, resendTo, button, busyButton, done, children, checkFields, fieldValues, footer }: Props) {
  const navigate = useNavigate();
  const { pathname, state }: { pathname: string; state: VerifyState | null } = useLocation();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState<"check" | "resend">();
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!state?.expiresAt) return <Navigate to={startPage} replace />;

  const { email, expiresAt, resendAt, sendsLeft, remember } = state;
  const expiresIn = Math.max(0, Math.ceil((expiresAt - now) / 1000));
  const resendIn = Math.max(0, Math.ceil((resendAt - now) / 1000));
  const neverSent = sendsLeft === 3; // the first email failed
  const locked = sendsLeft <= 0 && resendIn > 0;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const fieldsAreRight = checkFields?.(event) ?? true;
    if (code.length < 6) setError(incomplete());
    if (code.length < 6 || !fieldsAreRight) return;

    setError("");
    setSending("check");
    const { status } = await post(submitTo, { ...fieldValues, email, code, remember });
    setSending(undefined);

    if (status === 200) {
      notify(done);
      navigate("/", { replace: true });
    } else if (status === 400) {
      setCode("");
      setError(t("This code is wrong or no longer works. Use the code in the newest email."));
    } else if (status === 429) {
      setCode("");
      setError(t("Too many wrong tries. This code is blocked. Send a new one when the time runs out."));
    } else setError(t("We could not check your code. Try again in a moment."));
  }

  function handleCode(next: string) {
    setCode(next);
    // Keep "enter all 6 digits" until there are 6. Any other error is about the old code.
    if (error !== incomplete() || next.length === 6) setError("");
  }

  async function sendAgain() {
    if (sending) return;

    setError("");
    setSending("resend");
    const { status, data } = await post<CodeReply>(resendTo, { email });
    setSending(undefined);

    if (status !== 200 || !data) {
      setError(t("We could not send a new code. Try again in a moment."));
      return;
    }
    const next = toVerifyState(email, data, remember);
    setNow(Date.now());
    navigate(pathname, { replace: true, state: next });
    if (data.code.expiresIn === 0) setError(t("We could not send a new code. Try again in a moment."));
    else notify(t("We sent a new code. Check your email."));
  }

  return (
    <AuthLayout title={title} scene={scene}>
      <p className="soft">{t(neverSent ? "We could not send a code to {email}." : "We sent a 6-digit code to {email}.", { email })}</p>
      <form onSubmit={handleSubmit} noValidate>
        <CodeField value={code} onChange={handleCode} error={error || undefined} />
        <p className={expiresIn > 0 ? "" : "error"}>
          {neverSent ? t("Send a new code to try again.") : expiresIn > 0 ? <>{t("Code expires in")} <strong className="time">{formatTime(expiresIn)}</strong></> : t("Your code has expired. Send a new one when you are ready.")}
        </p>
        {children}
        <button className="main">{sending === "check" ? <><RunningDuckling />{busyButton}</> : button}</button>
      </form>
      <button type="button" onClick={sendAgain} disabled={resendIn > 0}>
        {sending === "resend" ? <><RunningDuckling />{t("Sending...")}</> : t("Send a new code")}
        {resendIn > 0 && !locked && <span className="time"> {t("in {time}", { time: formatTime(resendIn) })}</span>}
      </button>
      <p className="soft note">
        {locked
          ? t("You have used all 3 codes. Sending is locked for 24 hours.")
          : sendsLeft > 0 && t(sendsLeft === 1 ? "You can send 1 more code." : "You can send {n} more codes.", { n: sendsLeft })}
      </p>
      <p className="switch">{footer}</p>
    </AuthLayout>
  );
}
