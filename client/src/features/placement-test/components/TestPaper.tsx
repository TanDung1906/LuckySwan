import { useEffect, useRef, useState } from "react";
import { post } from "../../../shared/api";
import type { Placement } from "../types";
import { AnswerSheet } from "./AnswerSheet";
import { ListeningAudio } from "./ListeningAudio";
import { Countdown } from "../../../shared/components/Countdown";

type Props = { placement: Placement; onNext: () => Promise<void> };

/** One half of the test: the paper on the left, the answer sheet on the right. */
export function TestPaper({ placement, onNext }: Props) {
  const { phase, hasAudio, secondsIn, secondsLeft } = placement;
  const listening = phase === "listening";
  const [questions, setQuestions] = useState(() => placement.questions.filter((question) => question.skill === phase));
  const [asking, setAsking] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [error, setError] = useState("");
  const saving = useRef(Promise.resolve()); // one at a time, so the last choice is the one that stays
  const empty = questions.filter((question) => !question.chosen).length;

  useEffect(() => {
    window.scrollTo(0, 0); // new browsers return a Promise here, and React must not get it
  }, []);

  function choose(number: number, label: string) {
    const before = questions.find((question) => question.number === number)?.chosen ?? null;
    const show = (chosen: string | null) =>
      setQuestions((all) => all.map((question) => (question.number === number ? { ...question, chosen } : question)));
    show(label);
    saving.current = saving.current.then(async () => {
      const { status } = await post("/api/placement-test/answer", { number, label });
      if (status === 204) return setError("");
      show(before);
      setError(status === 409 ? "This part of the test is closed." : `We could not save question ${number}. Choose it again.`);
    });
  }

  async function next() {
    setLeaving(true);
    await saving.current;
    await onNext();
    setLeaving(false);
  }

  const file = `/api/placement-test/files/${phase}.pdf`;
  return (
    <main className="test">
      <h1 className="hidden">{listening ? "Listening" : "Reading"}</h1>
      <section className="test-paper" aria-label="Test paper">
        <iframe src={`${file}#navpanes=0&view=FitH`} title={`${listening ? "Listening" : "Reading"} paper`} />
        <a href={file} target="_blank" rel="noreferrer">Open the paper in a new tab</a>
      </section>
      <section className="test-side" aria-label="Answer sheet">
        <div className="test-top">
          <h2>{listening ? "Listening" : "Reading"}</h2>
          {listening && hasAudio && <ListeningAudio secondsIn={secondsIn ?? 0} onEnd={next} />}
          {!listening && <Countdown seconds={secondsLeft ?? 0} onEnd={next} />}
          <p className="soft">{questions.length - empty} of {questions.length} answered</p>
          <p className="error" role="alert">{error}</p>
        </div>
        <AnswerSheet questions={questions} onChoose={choose} />
        {(!listening || !hasAudio) && (
          <div className="test-finish">
            {asking ? (
              <>
                <p role="status">
                  {empty > 0 && `${empty} ${empty === 1 ? "question has" : "questions have"} no answer. `}
                  {listening ? "You cannot come back to Listening." : "You cannot change your answers after this."}
                </p>
                <button type="button" className="main" disabled={leaving} onClick={next}>{listening ? "Start Reading" : "Finish the test"}</button>
                <button type="button" disabled={leaving} onClick={() => setAsking(false)}>Keep working</button>
              </>
            ) : (
              <button type="button" className="main" onClick={() => setAsking(true)}>{listening ? "Go to Reading" : "Finish"}</button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
