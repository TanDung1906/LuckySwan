import type { QuestionSet } from "../types";
import { Passage } from "../../../shared/components/Passage";
import { QuestionCard } from "./QuestionCard";
import { t } from "../../../shared/language";

type Props = {
  set: QuestionSet;
  files: string; // where the sound and pictures of this attempt are
  controls: boolean; // an open exam plays the sound by itself, once
  locked: boolean;
  onChoose: (number: number, label: string) => void;
};

/** Questions that belong together, next to their text, picture or sound. */
export function SetView({ set, files, controls, locked, onChoose }: Props) {
  const first = set.questions[0].number;
  const beside = set.hasPicture || set.text !== null;
  return (
    <div className={beside ? "set beside" : "set"}>
      {(beside || (set.hasAudio && controls)) && (
        <div className="set-source" tabIndex={set.text ? 0 : undefined} role={set.text ? "region" : undefined} aria-label={set.text ? t("Text") : undefined}>
          {set.hasAudio && controls && <audio key={first} controls src={`${files}/audio/${first}`} />}
          {set.hasPicture && <img src={`${files}/picture/${first}`} alt={t("Picture for question {number}", { number: first })} />}
          {set.text !== null && <div lang="en"><Passage content={set.text} /></div>}
        </div>
      )}
      <div>
        {set.questions.map((question) => (
          <QuestionCard key={question.number} question={question} locked={locked} onChoose={(label) => onChoose(question.number, label)} />
        ))}
      </div>
    </div>
  );
}
