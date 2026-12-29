import { type FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { post } from "../../../shared/api";
import scene from "../assets/login-scene.svg";
import { AuthLayout } from "../components/AuthLayout";
import { Field } from "../../../shared/components/Field";

export function Login() {
  const navigate = useNavigate();
  const accountCreated = useLocation().state?.accountCreated === true;
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const account = Object.fromEntries(new FormData(event.currentTarget));
    setError("");
    setSending(true);
    const { status } = await post("/api/auth/login", account);
    setSending(false);

    if (status === 200) navigate("/");
    else if (status === 401) setError("The email or password is wrong.");
    else setError("We could not sign you in. Try again in a moment.");
  }

  return (
    <AuthLayout title="Welcome back" scene={scene} divider="or use your email">
      {accountCreated && <p className="success" role="status">Your account is ready. Sign in to start.</p>}
      <form onSubmit={handleSubmit}>
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Password" name="password" type="password" autoComplete="current-password" required />
        <p className="error" role="alert">{error}</p>
        <button className="main">{sending ? "Signing in..." : "Sign in"}</button>
      </form>
      <p className="switch">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
