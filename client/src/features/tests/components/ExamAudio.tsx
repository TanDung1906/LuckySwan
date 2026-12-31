import { useEffect, useRef, useState } from "react";
import type { QuestionSet } from "../types";
import { t } from "../../../shared/language";

type Props = { sets: QuestionSet[]; files: string; start: number; onSet: (index: number) => void };

/**
 * Plays the whole Listening exam, one sound after another, each only once.
 * shortcut: a refresh plays the current sound from its start, save the second too if learners use that to hear it twice
 */
export function ExamAudio({ sets, files, start, onSet }: Props) {
  const player = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(start);
  const [stopped, setStopped] = useState<"blocked" | "broken">();
  const latestOnSet = useRef(onSet);
  latestOnSet.current = onSet;
  const set = sets[index];

  const play = () => {
    setStopped(undefined);
    player.current?.play().catch((error: Error) => {
      // The browser wants a click first after a refresh.
      if (error.name === "NotAllowedError") setStopped("blocked");
    });
  };
  useEffect(() => {
    if (!set) return;
    latestOnSet.current(index);
    play();
  }, [index]);

  if (!set) return <p role="status">{t("The sound is over. Go to Reading when you are ready.")}</p>;
  const numbers = set.questions.map((question) => question.number);
  return (
    <div className="exam-audio">
      <audio
        ref={player}
        src={`${files}/audio/${numbers[0]}`}
        onEnded={() => setIndex(index + 1)}
        onError={() => setStopped("broken")}
      />
      {stopped
        ? (
          <>
            <span role="alert">{stopped === "blocked" ? t("Your exam is waiting.") : t("We could not play this sound.")}</span>
            <button type="button" className="main" onClick={() => {
              if (stopped === "broken") player.current?.load();
              play();
            }}>{stopped === "blocked" ? t("Continue") : t("Try again")}</button>
          </>
        )
        : <span>{t(numbers.length > 1 ? "Playing {n} to {last}" : "Playing {n}", { n: numbers[0], last: numbers.at(-1)! })}</span>}
      <label>
        {t("Volume")}
        <input type="range" min="0" max="1" step="0.05" defaultValue="1" onChange={(event) => { player.current!.volume = event.target.valueAsNumber; }} />
      </label>
    </div>
  );
}
