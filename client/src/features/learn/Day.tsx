import { useEffect, useState } from "react";
import { Link } from "react-router";
import { EnglishName } from "../../shared/components/EnglishName";
import { post } from "../../shared/api";
import { RunningDuckling } from "../../shared/components/Cygnet";
import { notify } from "../../shared/notify";
import type { Today } from "../../shared/today";
import { Cards } from "./Cards";
import { LessonText } from "./LessonText";
import { Lily } from "../../shared/components/Lily";
import { type Block, Mixed, type Right } from "./Mixed";
import { Checked, QuickCheck } from "./QuickCheck";
import { StepBar } from "./StepBar";
import type { TopicWords, Word } from "./gap";
import type { CheckResult, LessonData, Question, Quiz } from "./types";
import { useLoad } from "./use-load";
import { t, tName } from "../../shared/language";
import "./learn.css";

type Step = "Review" | "Words" | "Lesson" | "Practice" | "Quick check";

const Wait = () => <div className="loading" role="status"><RunningDuckling />{t("Loading...")}</div>;
const Failure = () => <p className="error" role="alert">{t("We could not load this. Refresh to try again.")}</p>;

/** One day of study: old things first, then new words and a new lesson, practice of both together, and a quick check. */
export function Day() {
  const { data: today, failed, reload } = useLoad<Today>("/api/today");
  const [step, setStep] = useState<Step>();
  const [result, setResult] = useState<Right>();
  const [practiced, setPracticed] = useState(false);
  const [checked, setChecked] = useState<CheckResult>();
  const [isOver, setIsOver] = useState(false); // the last step is done, also when the lesson did not go well
  useEffect(() => { window.scrollTo(0, 0); }, [step, result, isOver]);

  if (failed) return <p className="wrap error" role="alert">{t("We could not load your day. Refresh to try again.")}</p>;
  if (!today) return <Wait />;
  const words = today.words?.left ? today.words : null;
  const lesson = today.lesson && !today.lesson.done ? today.lesson : null;
  const check = today.quiz ?? lesson; // it opens when the lesson was practiced
  const steps = ([["Review", today.review.waits], ["Words", words], ["Lesson", lesson], ["Practice", words || lesson], ["Quick check", check]] as const).filter(([, isOn]) => isOn).map(([name]) => name);
  const now = step && steps.includes(step) ? step : steps[0];

  if (isOver && lesson) {
    return (
      <main className="wrap">
        <title>{`${t("Today")} - LuckySwan`}</title>
        <div className="lesson the-end">
          {checked ? <><Checked result={checked} /><h2>{t("Almost there")}</h2></> : <><Lily state="new" /><h1>{t("Almost there")}</h1></>}
          <p><strong>{tName(lesson.title)}</strong></p>
          <p className="soft">{t("You need 80% right. Read the lesson once more.")}</p>
          <div className="the-end-buttons">
            <button type="button" className="main" onClick={() => { setIsOver(false); setChecked(undefined); setPracticed(false); setStep("Lesson"); }}>{t("Learn it again")}</button>
            <Link className="button" to="/">{t("Back to Today")}</Link>
          </div>
        </div>
      </main>
    );
  }
  if (!now) {
    return (
      <main className="wrap">
        <title>{`${t("Today")} - LuckySwan`}</title>
        <div className="lesson the-end">
          {checked ? <><Checked result={checked} /><h2>{t("Done for today")}</h2></> : <><Lily state="known" /><h1>{t("Done for today")}</h1></>}
          {!checked && result && result.total > 0 && <p>{t("{n} of {all} right the first time.", { n: result.right, all: result.total })}</p>}
          <p className="soft">{t("Tomorrow we start with what you learned.")}</p>
          <div className="the-end-buttons">
            <Link className="button main" to="/">{t("Back to Today")}</Link>
            <Link className="button" to="/learn">{t("More lessons")}</Link>
          </div>
        </div>
      </main>
    );
  }
  const go = () => setStep(steps[steps.indexOf(now) + 1]);
  const end = async (right: Right) => { setResult(right); await reload(); setStep(undefined); };
  return (
    <>
      <title>{`${t("Today")} - LuckySwan`}</title>
      <StepBar back={{ to: "/", text: t("Today") }} steps={steps} step={now} locked={today.quiz || practiced ? undefined : "Quick check"} onStep={setStep} />
      <main className="wrap">
        <div className={now === "Practice" || now === "Review" || now === "Quick check" ? "lesson practicing" : "lesson"}>
          {now === "Review" && <Review onEnd={end} />}
          {now === "Words" && words && <NewWords number={words.number} endLabel={t(lesson ? "Go to the lesson" : "Practice")} onEnd={go} />}
          {now === "Lesson" && lesson && <NewLesson id={lesson.id} onEnd={go} />}
          {now === "Practice" && <NewPractice number={words?.number} lesson={lesson} lastLabel={check ? t("Next") : undefined} onEnd={check ? (right) => { setResult(right); setPracticed(true); go(); } : end} />}
          {now === "Quick check" && check && <QuickCheck lessonId={check.id} onEnd={async (one) => { setChecked(one); await reload(); setIsOver(true); setStep(undefined); }} />}
        </div>
      </main>
    </>
  );
}

function Review({ onEnd }: { onEnd: (result: Right) => void }) {
  const [work, setWork] = useState<{ lessons: Block[]; words: Word[] }>();
  const [failed, setFailed] = useState(false);
  async function finish(result: Right) {
    const { status } = await post("/api/today/review/finish", {});
    if (status === 204) onEnd(result);
    else notify(t("We could not save your review. Try again."), "error");
  }
  useEffect(() => {
    post<{ lessons: Block[]; words: Word[]; missed: Quiz | null }>("/api/today/review", {}).then(({ status, data }) => {
      if (status !== 200 || !data) return setFailed(true);
      const { words, missed } = data;
      const lessons = missed ? [...data.lessons, { id: 0, title: t("What you missed"), questions: missed.questions, api: `/api/quizzes/${missed.id}` }] : data.lessons;
      if (!lessons.length && !words.length) return finish({ right: 0, total: 0 });
      setWork({ lessons, words });
    });
  }, []);
  if (failed) return <Failure />;
  return work ? <Mixed {...work} onEnd={finish} /> : <Wait />;
}

function NewWords({ number, endLabel, onEnd }: { number: number; endLabel: string; onEnd: () => void }) {
  const { data, failed } = useLoad<TopicWords>(`/api/words/topics/${number}`);
  if (failed) return <Failure />;
  return data ? <><h1 className="cards-title"><EnglishName>{data.topic}</EnglishName></h1><Cards words={data.words} endLabel={endLabel} onEnd={onEnd} /></> : <Wait />;
}

function NewLesson({ id, onEnd }: { id: number; onEnd: () => void }) {
  const { data, failed } = useLoad<LessonData>(`/api/lessons/${id}`);
  if (failed) return <Failure />;
  return data ? <><LessonText title={tName(data.title)} body={data.body} /><button type="button" className="main" onClick={onEnd}>{t("Practice")}</button></> : <Wait />;
}

/** The new words and the new lesson together. What was answered before a refresh does not come back. */
function NewPractice({ number, lesson, lastLabel, onEnd }: { lastLabel?: string; number?: number; lesson: { id: number; title: string } | null; onEnd: (result: Right) => void }) {
  const [work, setWork] = useState<{ lessons: Block[]; words: Word[] }>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    async function load() {
      const [topic, practice] = await Promise.all([
        number ? fetch(`/api/words/topics/${number}`).then((response) => (response.ok ? (response.json() as Promise<TopicWords>) : Promise.reject(new Error(`Status ${response.status}`)))) : null,
        lesson ? post<{ questions: Question[] }>(`/api/lessons/${lesson.id}/start`, {}) : null,
      ]);
      if (practice && !practice.data) throw new Error(`Status ${practice.status}`);
      setWork({ words: topic?.words.filter((word) => !word.learned) ?? [], lessons: lesson && practice?.data ? [{ ...lesson, questions: practice.data.questions }] : [] });
    }
    load().catch(() => setFailed(true));
  }, []);
  if (failed) return <Failure />;
  return work ? <Mixed {...work} lastLabel={lastLabel} onEnd={onEnd} /> : <Wait />;
}
