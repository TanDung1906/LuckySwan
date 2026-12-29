import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import { post } from "../../../shared/api";
import scene from "../assets/signup-scene.svg";
import { type CodeReply, toVerifyState } from "../code-status";
import { AuthLayout } from "../components/AuthLayout";
import { Field } from "../../../shared/components/Field";

type Errors = Record<string, string | undefined>;

const invalid: Errors = {
  name: "Enter your name.",
  email: "Enter a valid email.",
  phone: "Use 10 digits, starting with 0.",
  password: "Use at least 8 characters.",
};
const taken: Errors = {
  email: "This email already has an account.",
  phone: "This phone number already has an account.",
};

export function Signup() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const { passwordAgain, ...account } = Object.fromEntries(new FormData(event.currentTarget));
    if (account.password !== passwordAgain) {
      setErrors({ passwordAgain: "The two passwords do not match." });
      return;
    }

    setErrors({});
    setSending(true);
    const { status, data } = await post<CodeReply & { field?: string }>("/api/auth/register", account);
    const field = data?.field ?? "";
    setSending(false);

    if (status === 201 && data) navigate("/verify", { state: toVerifyState(String(account.email), data) });
    else if (status === 409 && taken[field]) setErrors({ [field]: taken[field] });
    else if (status === 400 && invalid[field]) setErrors({ [field]: invalid[field] });
    else setErrors({ form: "We could not create your account. Try again in a moment." });
  }

  return (
    <AuthLayout title="Create your account" scene={scene} divider="or fill in your details">
      <form onSubmit={handleSubmit}>
        <Field label="Full name" name="name" autoComplete="name" required error={errors.name} />
        <div className="pair">
          <Field label="Email" name="email" type="email" autoComplete="email" required error={errors.email} />
          <Field label="Phone number (optional)" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            hint="Use at least 8 characters."
            error={errors.password}
          />
          <Field
            label="Password again"
            name="passwordAgain"
            type="password"
            autoComplete="new-password"
            required
            error={errors.passwordAgain}
          />
        </div>
        <p className="error" role="alert">{errors.form}</p>
        <button className="main">{sending ? "Creating account..." : "Create account"}</button>
      </form>
      <p className="switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
