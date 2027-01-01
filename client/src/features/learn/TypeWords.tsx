import { useState } from "react";
import { post } from "../../shared/api";
import { notify } from "../../shared/notify";
import { Dictation } from "./Dictation";
import { Example, Listen } from "./Example";
import { Swim } from "./Swim";
import { Typed } from "./Typed";
import { around, hide, type Word } from "./gap";
import { t } from "../../shared/language";

/** Type each word into its sentence. Every third one is a sentence to hear and type. A wrong one comes back at the end, until it is right. */
export function TypeWords({ words, endLabel, onEnd }: { words: Word[]; endLabel: string; onEnd: (right: number, missed: Word[]) => void }) {
  const [line, setLine] = useState(words);
  const [missed, setMissed] = useState(new Set<number>());
  const [answer, setAnswer] = useState<{ isRight: boolean; correct: string }>();
  const [busy, setBusy] = useState(false);
  const one = line[0];
  const [before, word, after] = around(one);
  const isHeard = words.indexOf(one) % 3 === 2 && !missed.has(one.id) && word !== "";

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
    if (!left.length) return onEnd(words.length - now.size, words.filter(({ id }) => now.has(id)));
    setMissed(now);
    setLine(left);
    setAnswer(undefined);
  }
  return (
    <>
      <Swim done={words.length - line.length + (answer?.isRight ? 1 : 0)} all={words.length} hops={Boolean(answer?.isRight)} />
      <p className="soft">{missed.has(one.id) ? t("Try this one again") : t("Word {n} of {all}", { n: words.length - line.filter(({ id }) => !missed.has(id)).length + 1, all: words.length })}</p>
      {isHeard && !answer ? <h1 className="prompt" id="prompt">{t("Listen and type the sentence")}</h1> : <h1 className="prompt" id="prompt" lang="vi">{one.meaning}</h1>}
      {isHeard && <Dictation key={`${one.id}-${line.length}`} word={one} busy={busy} isOver={Boolean(answer)} onEnd={(isRight) => send(isRight ? one.word : "?")} />}
      {!isHeard && <p className="words-gap" id="gap" lang="en">{before}<b>{answer ? word : hide(word)}</b>{after}</p>}
      {(!isHeard || answer) && <p className="soft words-said" lang="vi">{one.translation}</p>}
      {!isHeard && <Typed key={`${one.id}-${line.length}`} isSentence={false} label={t("The missing word")} busy={busy} answer={answer} onSend={send} />}
      <div className="after" role="status">
        {answer && <p><strong className={answer.isRight ? "success" : "error"}>{answer.isRight ? t("Right.") : t("The answer: {answer}", { answer: answer.correct })}</strong> {one.sound} <Listen text={one.word} label={t("Listen to {word}", { word: one.word })} sound={`/api/words/${one.id}/word`} /></p>}
      </div>
      {answer && !isHeard && <Example text={`${before}**${word}**${after}`} sound={`/api/words/${one.id}/example`} />}
      {answer && <button type="button" className="main" autoFocus onClick={next}>{answer.isRight && line.length === 1 ? endLabel : t("Next")}</button>}
    </>
  );
}
