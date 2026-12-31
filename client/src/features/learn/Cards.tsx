import { useEffect, useState } from "react";
import { ChooseVoice } from "./ChooseVoice";
import { Example, Listen } from "./Example";
import { around, type Word } from "./gap";
import { speak } from "./speak";
import { t, tName } from "../../shared/language";

/** One word at a time: the word in front, what it means behind. The arrow keys move, space turns the card. */
export function Cards({ words, endLabel, onEnd }: { words: Word[]; endLabel: string; onEnd: () => void }) {
  const [at, setAt] = useState(0);
  const [isBack, setIsBack] = useState(false);
  const one = words[at];
  const sound = `/api/words/${one.id}/word`;
  const isLast = at === words.length - 1;
  const [before, word, after] = around(one);

  const go = (to: number) => {
    if (to < 0 || to >= words.length) return;
    setAt(to);
    setIsBack(false);
  };
  useEffect(() => {
    function press(event: KeyboardEvent) {
      if ((event.target as Element).tagName === "SELECT") return; // the arrows choose the voice there
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") go(at + 1);
      else if (event.key === "ArrowLeft") go(at - 1);
      else if (event.key === " " && !(event.target as Element).closest("button, a")) setIsBack(!isBack);
      else return;
      event.preventDefault();
    }
    addEventListener("keydown", press);
    return () => removeEventListener("keydown", press);
  }, [at, isBack]);

  return (
    <div className="cards-one">
      <div className="cards-top">
        <p className="soft" role="status">{t("{n} of {all}", { n: at + 1, all: words.length })}</p>
        <ChooseVoice onChoose={(accent) => speak(one.word, accent, sound)} />
      </div>
      <progress className="words-bar" max={words.length} value={at + 1} aria-label={t("Cards")} />
      <div className="card" key={one.id} onClick={(event) => !(event.target as Element).closest("button") && setIsBack(!isBack)}>
        <div className={isBack ? "card-sides turned" : "card-sides"}>
          <div className="card-side" inert={isBack}>
            <h2 lang="en">{one.word}</h2>
            <p className="soft">{tName(one.kind)} {one.sound}</p>
            <Listen text={one.word} label={t("Listen to {word}", { word: one.word })} sound={sound} />
          </div>
          <div className="card-side" inert={!isBack}>
            <p className="card-meaning" lang="vi">{one.meaning}</p>
            <Example text={`${before}**${word}**${after}`} sound={`/api/words/${one.id}/example`} />
            <p className="soft" lang="vi">{one.translation}</p>
          </div>
        </div>
      </div>
      <div className="card-buttons">
        <button type="button" disabled={at === 0} onClick={() => go(at - 1)}>{t("Back")}</button>
        <button type="button" onClick={() => setIsBack(!isBack)}>{isBack ? t("Word") : t("Meaning")}</button>
        {isLast ? <button type="button" className="main" onClick={onEnd}>{endLabel}</button> : <button type="button" className="main" onClick={() => go(at + 1)}>{t("Next")}</button>}
      </div>
    </div>
  );
}
