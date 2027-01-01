import { type FormEvent, useState } from "react";
import { t } from "../../shared/language";

/** Type the missing words, or a whole sentence. */
export function Typed({ isSentence, label, busy, answer, onSend }: { isSentence: boolean; label: string; busy: boolean; answer?: { isRight: boolean }; onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (text.trim()) onSend(text);
  }
  return (
    <form className={isSentence ? "typed sentence" : "typed"} onSubmit={submit}>
      <input
        aria-label={label} aria-describedby="prompt gap" placeholder={label} value={text} onChange={(event) => setText(event.target.value)}
        className={answer && (answer.isRight ? "right" : "wrong")} readOnly={busy || Boolean(answer)} maxLength={300} autoFocus autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
      />
      {!answer && <button type="submit" disabled={busy || !text.trim()}>{t("Check")}</button>}
    </form>
  );
}
