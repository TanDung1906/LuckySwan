import { useEffect, useRef, useState } from "react";
import { post } from "../../shared/api";
import { Marked, Passage } from "../../shared/components/Passage";
import { notify } from "../../shared/notify";
import { Typed } from "./Typed";
import type { Answer, Question, Result } from "./types";

/** One question at a time. A wrong one comes back at the end, until it is right. */
export function Practice({ api, title, questions, onEnd }: { api: string; title: string; questions: Question[]; onEnd: (result: Result) => void }) {
  // After a refresh, the practice goes on with what is left.
  const [line, setLine] = useState(() => [...questions.filter((one) => one.answered === null), ...questions.filter((one) => one.answered === false)]);
  const [missed, setMissed] = useState(() => new Set(questions.filter((one) => one.answered === false).map((one) => one.id)));
  const [answer, setAnswer] = useState<Answer & { chosen: string }>();
  const [busy, setBusy] = useState(false);
  const prompt = useRef<HTMLHeadingElement>(null);
  const question = line[0];
  useEffect(() => { prompt.current?.focus({ preventScroll: true }); }, [line]);

  async function send(chosen: string) {
    setBusy(true);
    const { status, data } = await post<Answer>(`${api}/answer`, { questionId: question.id, [question.kind === "choice" ? "label" : "text"]: chosen });
    if (status === 200 && data) setAnswer({ chosen, ...data });
    else notify(status === 409 ? "This practice ended in another tab. Refresh to start again." : "We could not save your answer. Try again.", "error");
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
    const { status, data } = await post<Result>(`${api}/finish`, {});
    if (status === 200 && data) return onEnd(data);
    notify("We could not save your result. Your answers are safe. Try again.", "error");
    setBusy(false);
  }

  // Every answer was given before a refresh, only the result is missing.
  if (!question) return <><h1>{title}</h1><p>You answered every question.</p><button type="button" className="main" disabled={busy} onClick={next}>See result</button></>;
  const { id, kind, passage, choices } = question;
  const mark = (label: string) => (!answer ? "" : label === answer.correct ? "right" : label === answer.chosen ? "wrong" : "");
  const said = question.prompt ?? answer?.heard?.prompt;
  const script = passage?.text ?? answer?.script;
  return (
    <div className={passage && (passage.hasPicture || !passage.hasAudio) ? "practice beside" : "practice"}>
      {passage && (
        <div className="practice-source">
          {passage.hasAudio && <audio key={passage.id} controls autoPlay src={`${api}/audio/${passage.id}`} />}
          {passage.hasPicture && <img src={`${api}/picture/${passage.id}`} alt="What the question is about" />}
          {script && <Passage content={script} />}
        </div>
      )}
      <div>
        <p className="soft">{missed.has(id) ? "Try this one again" : `Question ${questions.length - line.filter((one) => !missed.has(one.id)).length + 1} of ${questions.length}`}</p>
        <h1 className="prompt" ref={prompt} tabIndex={-1}>{said ? <Marked text={said} /> : passage?.hasAudio ? "Listen and choose" : "Choose the best answer"}</h1>
        {kind === "choice" ? (
          <div className="picks">
            {choices.map(({ label, content }, index) => (
              <button key={label} type="button" className={mark(label)} disabled={busy || Boolean(answer)} onClick={() => send(label)}>
                <i>{label}</i>{content ?? answer?.heard?.choices[index]}
              </button>
            ))}
          </div>
        ) : <Typed key={`${id}-${line.length}`} isSentence={kind === "write"} label={kind === "write" ? "Write the sentence" : "Type the missing words"} busy={busy} answer={answer} onSend={send} />}
        <div className="after" role="status">
          {answer && (
            <>
              <p>
                <strong className={answer.isRight ? "success" : "error"}>{answer.isRight ? "Right." : kind === "choice" ? `The answer is ${answer.correct}.` : <>The answer: {answer.correct}</>}</strong>{" "}
                <span lang="vi">{answer.explanation}</span>
              </p>
              {!answer.isRight && <p className="soft">You get this one again at the end.</p>}
            </>
          )}
        </div>
        {answer && <button type="button" className="main" autoFocus disabled={busy} onClick={next}>{answer.isRight && line.length === 1 ? "See result" : "Next"}</button>}
      </div>
    </div>
  );
}
