import { useEffect, useRef, useState } from "react";
import { post } from "../../shared/api";
import { Marked, Passage } from "../../shared/components/Passage";
import { notify } from "../../shared/notify";
import { FindMistake } from "./FindMistake";
import { readMistake } from "./mistake";
import { Swim } from "./Swim";
import { Typed } from "./Typed";
import type { Answer, Question, Result } from "./types";
import { t } from "../../shared/language";

/** One question at a time. A wrong one comes back at the end, until it is right. */
export function Practice<T extends { right: number; total: number } = Result>({ api, title, questions, endLabel = t("See result"), onEnd }: { api: string; title: string; questions: Question[]; endLabel?: string; onEnd: (result: T) => void }) {
  // After a refresh, the practice goes on with what is left.
  const [line, setLine] = useState(() => [...questions.filter((one) => one.answered === null), ...questions.filter((one) => one.answered === false)]);
  const [missed, setMissed] = useState(() => new Set(questions.filter((one) => one.answered === false).map((one) => one.id)));
  const [answer, setAnswer] = useState<Answer & { chosen: string }>();
  const [busy, setBusy] = useState(false);
  const prompt = useRef<HTMLHeadingElement>(null);
  const question = line[0];
  // A question to type puts the cursor in its own box.
  useEffect(() => { if (!document.activeElement?.closest(".typed")) prompt.current?.focus({ preventScroll: true }); }, [line]);

  async function send(chosen: string) {
    setBusy(true);
    const { status, data } = await post<Answer>(`${api}/answer`, { questionId: question.id, [question.kind === "choice" ? "label" : "text"]: chosen });
    if (status === 200 && data) setAnswer({ chosen, ...data });
    else notify(status === 409 ? t("This practice ended in another tab. Refresh to start again.") : t("We could not save your answer. Try again."), "error");
    setBusy(false);
  }
  async function next() {
    const left = question ? (answer?.isRight ? line.slice(1) : [...line.slice(1), question]) : [];
    if (left.length) {
      if (!answer?.isRight) setMissed(new Set(missed).add(question.id));
      setLine(left);
      setAnswer(undefined);
      return;
    }
    setBusy(true);
    const { status, data } = await post<T>(`${api}/finish`, {});
    if (status === 200 && data) return onEnd(data);
    notify(t("We could not save your result. Your answers are safe. Try again."), "error");
    setBusy(false);
  }

  // Every answer was given before a refresh, only the result is missing.
  if (!question) return <><h1>{title}</h1><p>{t("You answered every question.")}</p><button type="button" className="main" disabled={busy} onClick={next}>{endLabel}</button></>;
  const { id, kind, passage, choices } = question;
  // Every second question that can, asks for the mistake. The other ones ask for the missing word.
  const isHunt = questions.filter((one) => one.hasMistake).findIndex((one) => one.id === id) % 2 === 0;
  const mistake = isHunt ? readMistake(question.prompt) : undefined;
  const mark = (label: string) => (!answer ? "" : label === answer.correct ? "right" : label === answer.chosen ? "wrong" : "");
  const said = question.prompt ?? answer?.heard?.prompt;
  const script = passage?.text ?? answer?.script;
  return (
    <div className={passage && (passage.hasPicture || !passage.hasAudio) ? "practice beside" : "practice"}>
      <Swim done={questions.length - line.length + (answer?.isRight ? 1 : 0)} all={questions.length} hops={Boolean(answer?.isRight)} />
      {passage && (
        <div className="practice-source" lang="en">
          {passage.hasAudio && <audio key={passage.id} controls autoPlay src={`${api}/audio/${passage.id}`} />}
          {passage.hasPicture && <img src={`${api}/picture/${passage.id}`} alt={t("What the question is about")} />}
          {script && <Passage content={script} />}
        </div>
      )}
      <div>
        <p className="soft">{missed.has(id) ? t("Try this one again") : t("Question {n} of {all}", { n: questions.length - line.filter((one) => !missed.has(one.id)).length + 1, all: questions.length })}</p>
        <h1 className="prompt" id="prompt" ref={prompt} tabIndex={-1} lang={said && !mistake ? "en" : undefined}>{mistake ? t("One word is wrong. Find it and fix it.") : said ? <Marked text={said} /> : passage?.hasAudio ? t("Listen and choose") : t("Choose the best answer")}</h1>
        {kind === "choice" ? (
          <div className="picks" lang="en">
            {choices.map(({ label, content }, index) => (
              <button key={label} type="button" className={mark(label)} disabled={busy || Boolean(answer)} onClick={() => send(label)}>
                <i>{label}</i>{content ?? answer?.heard?.choices[index]}
              </button>
            ))}
          </div>
        ) : mistake ? <FindMistake key={`${id}-${line.length}`} mistake={mistake} busy={busy} answer={answer} onSend={send} />
          : <Typed key={`${id}-${line.length}`} isSentence={kind === "write"} label={kind === "write" ? t("Write the sentence") : t("Type the missing words")} busy={busy} answer={answer} onSend={send} />}
        <div className="after" role="status">
          {answer && (
            <>
              <p>
                <strong className={answer.isRight ? "success" : "error"}>{answer.isRight ? t("Right.") : kind === "choice" ? t("The answer is {answer}.", { answer: answer.correct }) : t("The answer: {answer}", { answer: answer.correct })}</strong>{" "}
                <span lang="vi">{answer.explanation}</span>
              </p>
              {!answer.isRight && <p className="soft">{t("You get this one again at the end.")}</p>}
            </>
          )}
        </div>
        {answer && <button type="button" className="main" autoFocus disabled={busy} onClick={next}>{answer.isRight && line.length === 1 ? endLabel : t("Next")}</button>}
      </div>
    </div>
  );
}
