import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import { post } from "../../../shared/api";
import { notify } from "../../../shared/notify";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { Field } from "../../../shared/components/Field";
import { useForm } from "../../../shared/use-form";
import scene from "../assets/login-scene.svg?raw";
import { type CodeReply, toVerifyState } from "../code-status";
import { AuthLayout } from "../components/AuthLayout";
import { rules } from "../rules";
import { t } from "../../../shared/language";

const loginRules = {
  email: rules.email,
  password: (value: string) => (value ? undefined : t("Enter your password.")),
};

export function Login() {
  const navigate = useNavigate();
  const { values, field, check, setServerErrors, formError } = useForm(loginRules);
  const [remember, setRemember] = useState(false);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!check(event) || sending) return;

    setSending(true);
    const { status, data } = await post<CodeReply & { blocked?: boolean; wait?: number }>("/api/auth/login", { ...values, remember });
    setSending(false);

    if (status === 200) {
      notify(t("Welcome back!"));
      navigate("/");
    } else if (data?.blocked) setServerErrors({ form: t("This account is inactive. Write to us on the Contact page.") });
    else if (status === 403 && data) navigate("/verify", { state: toVerifyState(values.email, data, remember) });
    else if (status === 429 && data?.wait) setServerErrors({ form: t("Too many wrong tries. Wait {n} min, or set a new password.", { n: Math.ceil(data.wait / 60) }) });
    else if (status === 401) setServerErrors({ form: t("The email or password is wrong.") });
    else setServerErrors({ form: t("We could not sign you in. Try again in a moment.") });
  }

  return (
    <AuthLayout title={t("Welcome back")} scene={scene} divider={t("or use your email")}>
      <form onSubmit={handleSubmit} noValidate>
        <Field label={t("Email")} type="email" autoComplete="email" required {...field("email")} />
        <Field label={t("Password")} type="password" autoComplete="current-password" required {...field("password")} />
        <div className="login-options">
          <label className="remember">
            <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
            {t("Keep me signed in")}
          </label>
          <Link className="button small" to="/forgot-password">{t("Forgot your password?")}</Link>
        </div>
        <p className="error" role="alert">{formError}</p>
        <button className="main">{sending ? <><RunningDuckling />{t("Signing in...")}</> : t("Sign in")}</button>
      </form>
      <p className="switch">
        {t("New here?")} <Link className="button small" to="/signup">{t("Create an account")}</Link>
      </p>
    </AuthLayout>
  );
}
