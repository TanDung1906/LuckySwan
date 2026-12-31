import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import { post } from "../../../shared/api";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { Field } from "../../../shared/components/Field";
import { useForm } from "../../../shared/use-form";
import scene from "../assets/login-scene.svg?raw";
import { type CodeReply, toVerifyState } from "../code-status";
import { AuthLayout } from "../components/AuthLayout";
import { messages, rules } from "../rules";

const forgotRules = { email: rules.email };

export function ForgotPassword() {
  const navigate = useNavigate();
  const { values, field, check, setServerErrors, formError } = useForm(forgotRules);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!check(event) || sending) return;

    setSending(true);
    const { status, data } = await post<CodeReply>("/api/auth/forgot-password", values);
    setSending(false);

    if (status === 200 && data) navigate("/reset-password", { state: toVerifyState(values.email, data) });
    else if (status === 404) setServerErrors({ email: "No account uses this email." });
    else if (status === 400) setServerErrors({ email: messages.email });
    else setServerErrors({ form: "We could not send a code. Try again in a moment." });
  }

  return (
    <AuthLayout title="Forgot your password?" scene={scene}>
      <p className="soft">Enter your email. We will send you a 6-digit code to set a new password.</p>
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Email" type="email" autoComplete="email" required {...field("email")} />
        <p className="error" role="alert">{formError}</p>
        <button className="main">{sending ? <><RunningDuckling />Sending...</> : "Send the code"}</button>
      </form>
      <p className="switch">
        Remember it now? <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
