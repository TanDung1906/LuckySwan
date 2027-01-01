import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { EnglishName } from "../../shared/components/EnglishName";
import { RunningDuckling } from "../../shared/components/Cygnet";
import { Cards } from "./Cards";
import { Lily } from "../../shared/components/Lily";
import { StepBar } from "./StepBar";
import { TypeWords } from "./TypeWords";
import type { TopicWords } from "./gap";
import { useLoad } from "./use-load";
import { t } from "../../shared/language";
import "./learn.css";

export function WordsTopic() {
  const { number = "" } = useParams();
  return <OneTopic key={number} number={number} />;
}

/** The cards of one topic, then typing its words. */
function OneTopic({ number }: { number: string }) {
  const { data, missing, failed } = useLoad<TopicWords>(`/api/words/topics/${encodeURIComponent(number)}`);
  const [step, setStep] = useState<"Cards" | "Practice">("Cards");
  const [right, setRight] = useState<number>();
  useEffect(() => { window.scrollTo(0, 0); }, [step, right]);

  if (failed) return <p className="wrap error" role="alert">{t("We could not load these words. Refresh to try again.")}</p>;
  if (missing) return <main className="wrap not-ready"><h1>{t("We do not have this topic")}</h1><Link className="button main" to="/words">{t("All topics")}</Link></main>;
  if (!data) return <div className="loading" role="status"><RunningDuckling />{t("Loading the words...")}</div>;

  const { words, topic } = data;
  if (right !== undefined) {
    return (
      <main className="wrap">
        <title>{`${topic} - LuckySwan`}</title>
        <div className="lesson the-end">
          <Lily state="once" />
          <h1><EnglishName>{topic}</EnglishName></h1>
          <p>{t("{n} of {all} right the first time.", { n: right, all: words.length })}</p>
          <p className="soft">{t("We ask you again before you forget them.")}</p>
          <div className="the-end-buttons">
            <Link className="button main" to="/words">{t("All topics")}</Link>
            <button type="button" onClick={() => { setRight(undefined); setStep("Cards"); }}>{t("See again")}</button>
          </div>
        </div>
      </main>
    );
  }
  return (
    <>
      <title>{`${topic} - LuckySwan`}</title>
      <StepBar back={{ to: "/words", text: t("All topics") }} steps={["Cards", "Practice"]} step={step} onStep={setStep} />
      <main className="wrap">
        <div className="lesson">
          {step === "Cards"
            ? <><h1 className="cards-title"><EnglishName>{topic}</EnglishName></h1><Cards words={words} endLabel={t("Practice")} onEnd={() => setStep("Practice")} /></>
            : <TypeWords words={words} endLabel={t("Finish")} onEnd={setRight} />}
        </div>
      </main>
    </>
  );
}
