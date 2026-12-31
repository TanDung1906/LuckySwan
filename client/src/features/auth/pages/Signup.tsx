import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import { post } from "../../../shared/api";
import { notify } from "../../../shared/notify";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { Field } from "../../../shared/components/Field";
import { useForm } from "../../../shared/use-form";
import scene from "../assets/signup-scene.svg?raw";
import { type CodeReply, toVerifyState } from "../code-status";
import { AuthLayout } from "../components/AuthLayout";
import { messages, passwordAgain, rules } from "../rules";

const taken: Record<string, string> = {
  email: "This email already has an account.",
  phone: "This phone number already has an account.",
};

const signupRules = { ...rules, passwordAgain };

export function Signup() {
  const navigate = useNavigate();
  const { values, field, check, setServerErrors, formError } = useForm(signupRules);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!check(event) || sending) return;

    const { passwordAgain, ...account } = values;
    setSending(true);
    const { status, data } = await post<CodeReply & { field?: string }>("/api/auth/register", account);
    setSending(false);

    const wrong = data?.field ?? "";
    if (status === 201 && data) {
      notify("Your account is ready. Now confirm your email.");
      navigate("/verify", { state: toVerifyState(account.email, data) });
    } else if (status === 409 && taken[wrong]) setServerErrors({ [wrong]: taken[wrong] });
    else if (status === 400 && messages[wrong]) setServerErrors({ [wrong]: messages[wrong] });
    else setServerErrors({ form: "We could not create your account. Try again in a moment." });
  }

  return (
    <AuthLayout title="Create your account" scene={scene} divider="or fill in your details">
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Full name" autoComplete="name" required {...field("name")} />
        <div className="pair">
          <Field label="Email" type="email" autoComplete="email" required {...field("email")} />
          <Field label="Phone number (optional)" type="tel" autoComplete="tel" {...field("phone")} />
          <Field
            label="Password"
            type="password"
            autoComplete="new-password"
            required
            hint="Use at least 8 characters."
            {...field("password")}
          />
          <Field label="Password again" type="password" autoComplete="new-password" required {...field("passwordAgain")} />
        </div>
        <p className="error" role="alert">{formError}</p>
        <button className="main">{sending ? <><RunningDuckling />Creating account...</> : "Create account"}</button>
      </form>
      <p className="switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
      <p className="small soft">
        How we use your data: <Link to="/privacy">Privacy</Link> and <Link to="/terms">Terms</Link>
      </p>
    </AuthLayout>
  );
}
