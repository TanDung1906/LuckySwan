import { useState } from "react";
import { post } from "../../shared/api";
import { notify } from "../../shared/notify";
import { Example, Listen } from "./Example";
import { Typed } from "./Typed";
import { around, hide, type Word } from "./gap";
import { t } from "../../shared/language";

/** Type each word into its sentence. A wrong one comes back at the end, until it is right. */
export function TypeWords({ words, endLabel, onEnd }: { words: Word[]; endLabel: string; onEnd: (right: number) => void }) {
  const [line, setLine] = useState(words);
  const [missed, setMissed] = useState(new Set<number>());
  const [answer, setAnswer] = useState<{ isRight: boolean; correct: string }>();
  const [busy, setBusy] = useState(false);
  const one = line[0];
  const [before, word, after] = around(one);

  async function send(text: string) {
    setBusy(true);
    const { status, data } = await post<{ isRight: boolean; correct: string }>("/api/words/answer", { wordId: one.id, text });
    if (status === 200 && data) setAnswer(data);
    else notify(t("We could not save your answer. Try again."), "error");
    setBusy(false);
  }
  function next() {
    const now = answer?.isRight ? missed : new Set(missed).add(one.id);
    const left = answer?.isRight ? line.slice(1) : [...line.slice(1), one];
    if (!left.length) return onEnd(words.length - now.size);
    setMissed(now);
    setLine(left);
    setAnswer(undefined);
  }
  return (
    <>
      <p className="soft">{missed.has(one.id) ? t("Try this one again") : t("Word {n} of {all}", { n: words.length - line.filter(({ id }) => !missed.has(id)).length + 1, all: words.length })}</p>
      <h1 className="prompt" lang="vi">{one.meaning}</h1>
      <p className="words-gap" lang="en">{before}<b>{answer ? word : hide(word)}</b>{after}</p>
      <p className="soft words-said" lang="vi">{one.translation}</p>
      <Typed key={`${one.id}-${line.length}`} isSentence={false} label={t("The missing word")} busy={busy} answer={answer} onSend={send} />
      <div className="after" role="status">
        {answer && <p><strong className={answer.isRight ? "success" : "error"}>{answer.isRight ? t("Right.") : t("The answer: {answer}", { answer: answer.correct })}</strong> {one.sound} <Listen text={one.word} label={t("Listen to {word}", { word: one.word })} sound={`/api/words/${one.id}/word`} /></p>}
      </div>
      {answer && <Example text={`${before}**${word}**${after}`} sound={`/api/words/${one.id}/example`} />}
      {answer && <button type="button" className="main" autoFocus onClick={next}>{answer.isRight && line.length === 1 ? endLabel : t("Next")}</button>}
    </>
  );
}
