import { useEffect, useState } from "react";
import { Practice } from "./Practice";
import { TypeWords } from "./TypeWords";
import type { Word } from "./gap";
import type { Question } from "./types";
import { t, tName } from "../../shared/language";

export type Block = { id: number; title: string; questions: Question[]; api?: string };
export type Right = { right: number; total: number };

/** Words and lessons in one practice: the words first, then each lesson. */
export function Mixed({ words, lessons, lastLabel = t("Finish"), onEnd }: { lastLabel?: string; words: Word[]; lessons: Block[]; onEnd: (result: Right) => void }) {
  const [at, setAt] = useState(words.length ? -1 : 0); // -1 is the words
  const [sum, setSum] = useState<Right>({ right: 0, total: 0 });
  const endLabel = at === lessons.length - 1 ? lastLabel : t("Next");
  useEffect(() => { window.scrollTo(0, 0); }, [at]);

  function next(right: number, total: number) {
    const now = { right: sum.right + right, total: sum.total + total };
    if (at === lessons.length - 1) return onEnd(now);
    setSum(now);
    setAt(at + 1);
  }
  if (at < 0) return <><p className="mixed-title">{t("Words")}</p><TypeWords words={words} endLabel={endLabel} onEnd={(right) => next(right, words.length)} /></>;
  const lesson = lessons[at];
  if (!lesson) return null;
  return (
    <>
      <p className="mixed-title">{tName(lesson.title)}</p>
      <Practice key={lesson.id} api={lesson.api ?? `/api/lessons/${lesson.id}`} title={tName(lesson.title)} questions={lesson.questions} endLabel={endLabel} onEnd={(result) => next(result.right, result.total)} />
    </>
  );
}
