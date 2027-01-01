import { useEffect, useState } from "react";
import { Link } from "react-router";
import { post } from "../../shared/api";
import { RunningDuckling } from "../../shared/components/Cygnet";
import { EnglishName } from "../../shared/components/EnglishName";
import { Lily } from "../../shared/components/Lily";
import { notify } from "../../shared/notify";
import { Practice } from "./Practice";
import { Checked } from "./QuickCheck";
import { TypeWords } from "./TypeWords";
import type { Word } from "./gap";
import type { CheckResult, Quiz } from "./types";
import { useLoad } from "./use-load";
import { t, tName } from "../../shared/language";
import "./learn.css";

type Learned = {
  lessons: { id: number; title: string; isWeak: boolean; count: number }[];
  topics: { number: number; topic: string; isWeak: boolean; count: number }[];
};
type Work = { quiz: Quiz | null; words: Word[] };
const sizes = [10, 20, 30];

/** The learner chooses what to review, answers, and sees what to look at again. */
export function ReviewOf() {
  const { data, failed, reload } = useLoad<Learned>("/api/quizzes/learned");
  const [work, setWork] = useState<Work>();
  const [words, setWords] = useState<CheckResult>(); // how the words went, they come first
  const [result, setResult] = useState<CheckResult>();
  useEffect(() => { window.scrollTo(0, 0); }, [work, words, result]);

  if (failed) return <p className="wrap error" role="alert">{t("We could not load this. Refresh to try again.")}</p>;
  if (!data) return <div className="loading" role="status"><RunningDuckling />{t("Loading...")}</div>;

  const again = async () => { await reload(); setWork(undefined); setWords(undefined); setResult(undefined); };
  function endWords(right: number, missed: Word[]) {
    const one = { right, total: work!.words.length, again: [], topics: data!.topics.filter(({ topic }) => missed.some((word) => word.topic === topic)) };
    if (work!.quiz) setWords(one);
    else setResult(one);
  }
  const endQuiz = (quiz: CheckResult) => setResult(words ? { ...words, right: words.right + quiz.right, total: words.total + quiz.total, again: quiz.again } : quiz);

  return (
    <>
      <title>{`${t("Test what you learned")} - LuckySwan`}</title>
      <div className="lesson-bar"><div className="wrap"><Link className="button small" to="/tests">{t("Tests")}</Link></div></div>
      <main className="wrap">
        {result ? (
          <div className="lesson the-end">
            <Checked result={result} />
            <div className="the-end-buttons">
              <button type="button" className="main" onClick={again}>{t("Review more")}</button>
              <Link className="button" to="/">{t("Back to Today")}</Link>
            </div>
          </div>
        ) : !work ? <Choose learned={data} onStart={setWork} /> : (
          <div className="lesson practicing">
            {work.words.length > 0 && !words
              ? <><p className="mixed-title">{t("Words")}</p><TypeWords words={work.words} endLabel={work.quiz ? t("Next") : t("See result")} onEnd={endWords} /></>
              : <><p className="mixed-title">{t("Lessons")}</p><Practice<CheckResult> api={`/api/quizzes/${work.quiz!.id}`} title={t("Lessons")} questions={work.quiz!.questions} onEnd={endQuiz} /></>}
          </div>
        )}
      </main>
    </>
  );
}

/** Weak parts are chosen already. */
function Choose({ learned: { lessons, topics }, onStart }: { learned: Learned; onStart: (work: Work) => void }) {
  const [chosenLessons, setLessons] = useState(() => lessons.filter((one) => one.isWeak).map((one) => one.id));
  const [chosenTopics, setTopics] = useState(() => topics.filter((one) => one.isWeak).map((one) => one.number));
  const [size, setSize] = useState(sizes[0]);
  const [busy, setBusy] = useState(false);

  if (!lessons.length && !topics.length) {
    return (
      <div className="lesson the-end">
        <Lily state="new" />
        <h1>{t("Test what you learned")}</h1>
        <p>{t("Finish one lesson to unlock short tests.")}</p>
        <div className="the-end-buttons"><Link className="button main" to="/today">{t("Start first lesson")}</Link></div>
      </div>
    );
  }
  const choose = (isOn: (one: { isWeak: boolean }) => boolean) => {
    setLessons(lessons.filter(isOn).map((one) => one.id));
    setTopics(topics.filter(isOn).map((one) => one.number));
  };
  const toggle = (list: number[], one: number) => (list.includes(one) ? list.filter((other) => other !== one) : [...list, one]);
  const count = [...lessons.filter((one) => chosenLessons.includes(one.id)), ...topics.filter((one) => chosenTopics.includes(one.number))].reduce((sum, one) => sum + one.count, 0);
  const hasWeak = [...lessons, ...topics].some((one) => one.isWeak);

  async function start() {
    setBusy(true);
    const { status, data } = await post<Work>("/api/quizzes/review", { lessons: chosenLessons, topics: chosenTopics, size });
    if (status === 200 && data) onStart(data);
    else {
      notify(t("We could not start the review. Try again in a moment."), "error");
      setBusy(false);
    }
  }
  return (
    <div className="review-of">
      <h1>{t("Test what you learned")}</h1>
      <div className="review-quick">
        {hasWeak && <button type="button" className="small" onClick={() => choose((one) => one.isWeak)}>{t("Weak parts")}</button>}
        <button type="button" className="small" onClick={() => choose(() => true)}>{t("All")}</button>
        <button type="button" className="small" onClick={() => choose(() => false)}>{t("None")}</button>
      </div>
      {lessons.length > 0 && (
        <fieldset>
          <legend>{t("Lessons")}</legend>
          {lessons.map(({ id, title, isWeak }) => (
            <label key={id} className="chip"><input type="checkbox" checked={chosenLessons.includes(id)} onChange={() => setLessons(toggle(chosenLessons, id))} />{tName(title)}{isWeak && <small>{t("weak")}</small>}</label>
          ))}
        </fieldset>
      )}
      {topics.length > 0 && (
        <fieldset>
          <legend>{t("Words")}</legend>
          {topics.map(({ number, topic, isWeak }) => (
            <label key={number} className="chip"><input type="checkbox" checked={chosenTopics.includes(number)} onChange={() => setTopics(toggle(chosenTopics, number))} /><EnglishName>{topic}</EnglishName>{isWeak && <small>{t("weak")}</small>}</label>
          ))}
        </fieldset>
      )}
      <fieldset className="review-size">
        <legend>{t("How many questions?")}</legend>
        {sizes.map((one) => <label key={one} className="chip"><input type="radio" name="size" checked={size === one} onChange={() => setSize(one)} />{one}</label>)}
      </fieldset>
      <div className="review-start">
        <button type="button" className="main" disabled={busy || count === 0} onClick={start}>{t("Start")}</button>
        <p className="soft" role="status">{count === 0 ? t("Choose at least one part.") : count < size ? t("These parts have only {n} questions, so you get {n}.", { n: count }) : ""}</p>
      </div>
    </div>
  );
}
