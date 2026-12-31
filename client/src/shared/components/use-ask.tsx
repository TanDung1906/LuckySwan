import { type ReactNode, useEffect, useRef, useState } from "react";
import { Cygnet } from "./Cygnet";
import { t } from "../language";

export type Question = { title: string; text: ReactNode; list?: string[]; action: string };

/** Asks before something important, in our own pop-up. `await ask(...)` is true when the user agrees. Put `popup` on the page. */
export function useAsk() {
  const [open, setOpen] = useState<Question & { answer: (yes: boolean) => void }>();
  const ask = (question: Question) => new Promise<boolean>((answer) => setOpen({ ...question, answer }));
  const popup = open && (
    <Ask {...open} onAnswer={(yes) => {
      setOpen(undefined);
      open.answer(yes);
    }} />
  );
  return [ask, popup] as const;
}

function Ask({ title, text, list, action, onAnswer }: Question & { onAnswer: (yes: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => dialog.current?.showModal(), []);
  const reply = (yes: boolean) => {
    dialog.current?.close(); // also puts the keyboard back on the button that opened this
    onAnswer(yes);
  };
  // Cancel comes first, so Enter never removes anything by accident. Escape also means no.
  return (
    <dialog ref={dialog} className="ask" aria-labelledby="ask-title" onClose={() => onAnswer(false)}>
      <Cygnet />
      <h2 id="ask-title">{title}</h2>
      <p>{text}</p>
      {list && <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>}
      <div className="actions">
        <button type="button" onClick={() => reply(false)}>{t("Cancel")}</button>
        <button type="button" className="main" onClick={() => reply(true)}>{action}</button>
      </div>
    </dialog>
  );
}
