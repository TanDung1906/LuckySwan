import { type FormEvent, useState } from "react";
import { Link, useOutletContext } from "react-router";
import { post } from "../../shared/api";
import { RunningDuckling } from "../../shared/components/Cygnet";
import { Field } from "../../shared/components/Field";
import { notify } from "../../shared/notify";
import { useForm } from "../../shared/use-form";
import type { UserContext } from "../../shared/user";
import "./info.css";

const text = (value: string) => (value.trim().length < 10 ? "Write at least 10 letters." : undefined);
const email = (value: string) => (/^\S+@\S+\.\S+$/.test(value.trim()) ? undefined : "Enter an email like name@example.com.");

export function Contact() {
  const { user } = useOutletContext<Partial<UserContext>>();
  return (
    <main className="wrap info">
      <title>Contact - LuckySwan</title>
      <h1>Contact</h1>
      <p className="lead">Found a mistake, or have an idea? Write to us.</p>
      {/* Two forms, because someone who is signed in has no email to fill in. */}
      <ContactForm key={user ? "user" : "visitor"} isVisitor={!user} />
    </main>
  );
}

function ContactForm({ isVisitor }: { isVisitor: boolean }) {
  const { values, field, check, setServerErrors, formError } = useForm(isVisitor ? { email, text } : { text });
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  const { error, ...message } = field("text");

  async function send(event: FormEvent<HTMLFormElement>) {
    if (!check(event) || state === "sending") return;
    setState("sending");
    const { status, data } = await post<{ field?: string; error?: string }>("/api/contact", values);
    setState(status === 204 ? "sent" : "writing");
    if (status === 204) notify("Your message is sent.");
    else if (data?.field === "email") setServerErrors({ email: "This email does not look right." });
    else setServerErrors({ form: data?.error ?? "We could not send it. Try again in a moment." });
  }

  if (state === "sent") {
    return (
      <div role="status">
        <h2>Thank you!</h2>
        <p>We read every message and answer by email.</p>
        <p><Link className="button" to="/">Back to the first page</Link></p>
      </div>
    );
  }
  return (
    <form className="contact" onSubmit={send} noValidate>
      {isVisitor && <Field label="Your email" type="email" autoComplete="email" required hint="We answer to this address." {...field("email")} />}
      <label htmlFor="contact-text">Your message</label>
      <textarea {...message} id="contact-text" rows={6} maxLength={2000} required aria-invalid={error ? true : undefined} aria-describedby="contact-note" />
      <p id="contact-note" className={error ? "error" : "soft"} aria-live="polite">{error ?? (isVisitor ? "" : "We answer to the email of your account.")}</p>
      <p className="error" role="alert">{formError}</p>
      <button className="main">{state === "sending" ? <><RunningDuckling />Sending...</> : "Send"}</button>
    </form>
  );
}
