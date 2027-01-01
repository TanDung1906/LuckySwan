import { type FormEvent, useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import type { UserContext } from "../../shared/user";
import { t } from "../../shared/language";
import { isSame, isStudied, wordsToHear } from "./hear";
import { around, type Word } from "./gap";
import { speak } from "./speak";

const SLOW = 0.7;

/** Listen to the sentence and type it word by word. Space checks a word at once: the first miss is a second try, the next one shows the word. */
export function Dictation({ word, busy, isOver, onEnd }: { word: Word; busy: boolean; isOver: boolean; onEnd: (isRight: boolean) => void }) {
  const { user } = useOutletContext<UserContext>();
  const [{ words, end }] = useState(() => wordsToHear(word.example));
  const [done, setDone] = useState<boolean[]>([]); // true when the learner typed it
  const [text, setText] = useState("");
  const [missed, setMissed] = useState(""); // the first try that was wrong
  const play = (speed?: number) => speak(word.example, user.accent, `/api/words/${word.id}/example`, speed);
  useEffect(() => play(), []);

  const now = words[done.length];
  const last = words[done.length - 1];
  function check(typed: string) {
    if (!now || !typed || typed === missed) return;
    const isRight = isSame(typed, now.text);
    if (!isRight && !missed) return setMissed(typed);
    const all = [...done, isRight];
    setDone(all);
    setText("");
    setMissed("");
    if (all.length === words.length) finish(all);
  }
  /** Only the studied word counts for the memory. A miss in the other words is shown and that is all. */
  function finish(all: boolean[]) {
    const [before, found] = around(word);
    const studied = isStudied(words, before, found);
    onEnd(all.every((isRight, index) => isRight || !studied[index]));
  }
  function type(typed: string) {
    if (/\S\s$/.test(typed)) {
      setText(typed.trim());
      check(typed.trim());
    } else setText(typed.trimStart());
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    if (now) check(text.trim());
    else finish(done); // the answer could not be saved the first time
  }
  return (
    <form className="dictation" onSubmit={submit}>
      <div className="dictation-play">
        <button type="button" onClick={() => play()}>{t("Listen again")}</button>
        <button type="button" onClick={() => play(SLOW)}>{t("Slower")}</button>
      </div>
      <p className="dictation-line" lang="en">
        {words.map(({ before, text: one }, index) => (
          <span key={index}>
            {index <= done.length && before}
            {index < done.length ? <b className={done[index] ? "right" : "wrong"}>{one}</b>
              : index === done.length ? (
                <input
                  aria-label={t("Word {n} of {all}", { n: index + 1, all: words.length })} aria-describedby="prompt" value={text} onChange={(event) => type(event.target.value)}
                  className={missed && text === missed ? "wrong" : undefined} maxLength={40} autoFocus autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
                />
              ) : <i aria-hidden="true" />}
          </span>
        ))}
        {!now && end}
      </p>
      {!isOver && <p className="dictation-says" role="status">
        {missed ? <strong className="error">{t("Not yet. Listen again and try once more.")}</strong>
          : last && <strong className={done.at(-1) ? "success" : "error"}>{done.at(-1) ? t("Right.") : t("The word is {word}.", { word: last.text })}</strong>}
        {!last && !missed && <span className="soft">{t("Press Space after each word.")}</span>}
      </p>}
      {!now && !busy && !isOver && <button type="submit">{t("Check")}</button>}
    </form>
  );
}
