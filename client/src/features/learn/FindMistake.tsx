import { useState } from "react";
import { t } from "../../shared/language";
import { type Mistake, placeOf, repair, wordsIn } from "./mistake";
import { Typed } from "./Typed";

/** Choose the wrong word in the sentence, then type it the right way. */
export function FindMistake({ mistake, busy, answer, onSend }: { mistake: Mistake; busy: boolean; answer?: { isRight: boolean; correct: string }; onSend: (text: string) => void }) {
  const [at, setAt] = useState<number>();
  const place = placeOf(mistake);
  const mark = (index: number) => (!answer ? "" : index === place ? "mistake" : index === at && !answer.isRight ? "wrong" : "");
  return (
    <>
      <p className="find-mistake" id="gap" lang="en">
        {wordsIn(mistake).map((word, index) => (
          <button key={index} type="button" className={mark(index)} aria-pressed={index === at} disabled={busy || Boolean(answer)} onClick={() => setAt(index)}>{answer && index === place ? <><s>{word}</s> {answer.correct}</> : word}</button>
        ))}
      </p>
      {at !== undefined && <Typed key={at} isSentence={false} label={t("Type it the right way")} busy={busy} answer={answer} onSend={(text) => onSend(repair(mistake, at, text))} />}
    </>
  );
}
