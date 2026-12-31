import { useEffect, useState } from "react";
import { Link } from "react-router";
import { post } from "../../shared/api";
import { RunningDuckling } from "../../shared/components/Cygnet";
import { notify } from "../../shared/notify";
import { Example } from "./Example";
import { Lily } from "./Lily";
import { Typed } from "./Typed";
import { around, hide, type Today, type Word } from "./gap";
import "./learn.css";

/** A few new words every day, and the old ones just before they are forgotten. */
export function DailyWords() {
  const [today, setToday] = useState<Today>();
  const [error, setError] = useState("");
  const [line, setLine] = useState<Word[]>(); // empty while reading the new words
  const [result, setResult] = useState<{ right: number; total: number }>();

  async function load(more = "") {
    try {
      const response = await fetch(`/api/words${more}`);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      setToday(await response.json());
      setLine(undefined);
      setResult(undefined);
    } catch {
      setError("We could not load your words. Refresh to try again.");
    }
  }
  useEffect(() => { load(); }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [line, result, today]);

  if (error) return <p className="wrap error" role="alert">{error}</p>;
  if (!today) return <div className="loading" role="status"><RunningDuckling />Loading your words...</div>;

  const { total, learned, known, due, fresh } = today;
  const left = total - learned - (result ? fresh.length : 0);
  const topics = [...new Set(fresh.map((one) => one.topic))].join(", ");

  if (line) return <main className="wrap"><div className="lesson"><TypeWords words={line} onEnd={(right) => { setLine(undefined); setResult({ right, total: line.length }); }} /></div></main>;
  if (result || (!due.length && !fresh.length)) {
    return (
      <main className="wrap">
        <title>Words - LuckySwan</title>
        <div className="lesson the-end">
          <Lily state="known" />
          <h1>{total ? "Done for today" : "No words yet"}</h1>
          {result && <p>{result.right} of {result.total} right the first time.</p>}
          {total > 0 && <p className="soft">We ask you again before you forget them.</p>}
          <div className="the-end-buttons">
            {left > 0 && <button type="button" onClick={() => load("?more=1")}>More words</button>}
            <Link className="button main" to="/learn">Learn</Link>
          </div>
        </div>
      </main>
    );
  }
  return (
    <main className="wrap">
      <title>Words - LuckySwan</title>
      <div className="lesson">
        <h1>{topics || "Words to review"}</h1>
        <p>
          {[fresh.length && `${fresh.length} new`, due.length && `${due.length} to review`].filter(Boolean).join(", ")}
          <span className="soft words-count">{learned} of {total} words learned, {known} you know well</span>
        </p>
        <progress className="words-bar" max={total} value={learned} aria-label="Words learned" />
        {fresh.length > 0 && (
          <ul className="words">
            {fresh.map((one) => {
              const [before, word, after] = around(one);
              return (
                <li key={one.id}>
                  <h2>{one.word}</h2>
                  <p className="soft">{one.kind} {one.sound}</p>
                  <p lang="vi"><strong>{one.meaning}</strong></p>
                  <Example text={`${before}**${word}**${after}`} />
                  <p className="soft" lang="vi">{one.translation}</p>
                </li>
              );
            })}
          </ul>
        )}
        <button type="button" className="main" onClick={() => setLine([...due, ...fresh])}>{fresh.length ? "Practice" : "Review"}</button>
      </div>
    </main>
  );
}

/** Type each word into its sentence. A wrong one comes back at the end, until it is right. */
function TypeWords({ words, onEnd }: { words: Word[]; onEnd: (right: number) => void }) {
  const [line, setLine] = useState(words);
  const [missed, setMissed] = useState(new Set<number>());
  const [answer, setAnswer] = useState<{ isRight: boolean; correct: string }>();
  const [busy, setBusy] = useState(false);
  const one = line[0];
  const [before, word, after] = around(one);

  async function send(text: string) {
    setBusy(true);
    const { status, data } = await post<{ isRight: boolean; correct: string }>("/api/words/answer", { wordId: one.id, text });
    if (status === 200 && data) setAnswer(data);
    else notify("We could not save your answer. Try again.", "error");
    setBusy(false);
  }
  function next() {
    const now = answer?.isRight ? missed : new Set(missed).add(one.id);
    const left = answer?.isRight ? line.slice(1) : [...line.slice(1), one];
    if (!left.length) return onEnd(words.length - now.size);
    setMissed(now);
    setLine(left);
    setAnswer(undefined);
  }
  return (
    <>
      <title>Words - LuckySwan</title>
      <p className="soft">{missed.has(one.id) ? "Try this one again" : `Word ${words.length - line.filter(({ id }) => !missed.has(id)).length + 1} of ${words.length}`}</p>
      <h1 className="prompt" lang="vi">{one.meaning}</h1>
      <p className="words-gap" lang="en">{before}<b>{answer ? word : hide(word)}</b>{after}</p>
      <p className="soft words-said" lang="vi">{one.translation}</p>
      <Typed key={`${one.id}-${line.length}`} isSentence={false} label="The missing word" busy={busy} answer={answer} onSend={send} />
      <div className="after" role="status">
        {answer && <p><strong className={answer.isRight ? "success" : "error"}>{answer.isRight ? "Right." : <>The answer: {answer.correct}</>}</strong> {one.sound}</p>}
      </div>
      {answer && <Example text={one.example} />}
      {answer && <button type="button" className="main" autoFocus onClick={next}>{answer.isRight && line.length === 1 ? "Finish" : "Next"}</button>}
    </>
  );
}
