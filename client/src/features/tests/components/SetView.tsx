import type { QuestionSet } from "../types";
import { Passage } from "../../../shared/components/Passage";
import { QuestionCard } from "./QuestionCard";

type Props = {
  set: QuestionSet;
  files: string; // where the sound and pictures of this attempt are
  controls: boolean; // an exam plays the sound by itself, once
  locked: (chosen: string | null) => boolean;
  onChoose: (number: number, label: string) => void;
};

/** Questions that belong together, next to their text, picture or sound. */
export function SetView({ set, files, controls, locked, onChoose }: Props) {
  const first = set.questions[0].number;
  // The script comes once every question has an answer. Its place is there from the start, so nothing jumps.
  const waitsForScript = controls && set.hasAudio && set.questions.length > 1 && set.text === null;
  const beside = set.hasPicture || set.text !== null || waitsForScript;
  return (
    <div className={beside ? "set beside" : "set"}>
      {(beside || (set.hasAudio && controls)) && (
        <div className="set-source" tabIndex={set.text ? 0 : undefined} role={set.text ? "region" : undefined} aria-label={set.text ? "Text" : undefined}>
          {set.hasAudio && controls && <audio key={first} controls src={`${files}/audio/${first}`} />}
          {set.hasPicture && <img src={`${files}/picture/${first}`} alt={`Picture for question ${first}`} />}
          {waitsForScript && <p className="soft">Answer every question to read what they say.</p>}
          {set.text !== null && <Passage content={set.text} />}
        </div>
      )}
      <div>
        {set.questions.map((question) => (
          <QuestionCard key={question.number} question={question} locked={locked(question.chosen)} onChoose={(label) => onChoose(question.number, label)} />
        ))}
      </div>
    </div>
  );
}
