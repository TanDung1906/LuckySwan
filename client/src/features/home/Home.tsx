import { type ReactNode, useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router";
import { EnglishName } from "../../shared/components/EnglishName";
import { post } from "../../shared/api";
import { useAsk } from "../../shared/components/use-ask";
import { notify } from "../../shared/notify";
import { reviewNames, type Today } from "../../shared/today";
import type { UserContext } from "../../shared/user";
import lake from "./assets/lake.svg";
import { cheerOf } from "./cheer";
import { ChooseCertificate } from "./components/ChooseCertificate";
import { Journey } from "./components/Journey";
import { Progress } from "./components/Progress";
import { growthOf } from "./growth";
import { useSeen } from "./use-seen";
import { t, tName } from "../../shared/language";
import "./home.css";

export function Home() {
  const { user, setUser } = useOutletContext<UserContext>();
  const { name, certificate, askedCertificate, canLearn } = user;
  const [choosing, setChoosing] = useState(!certificate && !askedCertificate);

  // The pop-up opens by itself once per account. After that, only the buttons open it.
  useEffect(() => {
    if (askedCertificate) return;
    post("/api/certificates/asked", {});
    setUser({ ...user, askedCertificate: true });
  }, []);

  const [today, setToday] = useState<Today>();
  const [error, setError] = useState("");
  const [ask, popup] = useAsk();
  useEffect(() => {
    if (!canLearn) return;
    fetch("/api/today")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`Status ${response.status}`))))
      .then(setToday)
      .catch(() => setError(t("We could not load your day. Refresh to try again.")));
  }, [canLearn]);

  async function skip() {
    if (!(await ask({ title: t("Start from the beginning?"), text: t("You begin with the first lesson for beginners. Higher levels open when you finish a level or take a test."), action: t("Start") }))) return;
    const { status } = await post("/api/tests/skip", {});
    if (status !== 204) return notify(t("We could not save this. Try again."), "error");
    setUser({ ...user, canLearn: true });
    notify(t("Learn and Words are open. You can take a test at any time."));
  }

  const learning = Boolean(certificate) && canLearn;
  const tasks = learning && today ? planOf(today) : [];
  const steps: Step[] = [
    { title: t("Choose a certificate"), detail: certificate ?? t("TOEIC first, IELTS later."), done: Boolean(certificate), action: certificate && <button type="button" className="small" onClick={() => setChoosing(true)}>{t("Change")}</button> },
    { title: t("Find your level"), detail: t("Take a full test, or skip it and start from zero.") },
    { title: t("Study every day"), detail: t("Old lessons, new words and one new lesson.") },
    { title: t("Test yourself again"), detail: t("See how far you have come.") },
  ];
  const next = (learning ? tasks : steps).findIndex((step) => !step.done);
  const growth = today ? growthOf(today.progress) : { stage: 0, walk: 0, swim: 0 };
  const before = useSeen(today || !learning ? growth : null);
  const cheer = today ? cheerOf(today.progress) : { text: "I grow when you learn. At 850 points I become a swan!" as const, run: 0 };

  return (
    <>
      <title>{`${t("Today")} - LuckySwan`}</title>
      {popup}
      <main>
        <div className={learning ? "lake day" : "lake day new"}>
          <img className="lake-scene" src={lake} alt="" />
          <div className="wrap">
            <div className="home-top">
              <p>{t("Hello, {name}", { name })}</p>
              {learning ? (
                <>
                  <p className="error" role="alert">{error}</p>
                  {today && (next < 0 ? (
                    <>
                      <h1>{t("Done for today")}</h1>
                      <p>{t("Tomorrow we start with what you learned.")}</p>
                      <Link className="button" to="/tests">{t("Test me")}</Link>
                    </>
                  ) : (
                    <>
                      <h1>{tasks[next].title}</h1>
                      <p>{tasks[next].detail}</p>
                      <Link className="button main" to="/today">{next > 0 ? t("Go on") : t("Start")}</Link>
                    </>
                  ))}
                </>
              ) : certificate ? (
                <>
                  <h1>{t("Find your {certificate} level", { certificate })}</h1>
                  <p>{t("Take a full test, or start from the first lesson.")}</p>
                  <Link className="button main" to="/tests">{t("Take the test")}</Link>
                  <button type="button" onClick={skip}>{t("Skip the test")}</button>
                </>
              ) : (
                <>
                  <h1>{t("What do you want to study for?")}</h1>
                  <p>{t("Choose a certificate to start.")}</p>
                  <button type="button" className="main" onClick={() => setChoosing(true)}>{t("Choose a certificate")}</button>
                </>
              )}
            </div>
            {(today || !learning) && <Journey now={growth} before={before} text={t(cheer.text, { n: cheer.run })} />}
          </div>
        </div>
        {!learning && <div className="sand"><div className="wrap"><Steps title={t("Your path")} steps={steps} next={next} /></div></div>}
        {learning && today && <Progress progress={today.progress} tasks={tasks} />}
      </main>
      {choosing && (
        <ChooseCertificate
          current={certificate}
          onChoose={(chosen) => {
            setUser({ ...user, certificate: chosen });
            setChoosing(false);
          }}
          onClose={() => setChoosing(false)}
        />
      )}
    </>
  );
}

type Step = { title: string; detail: ReactNode; done?: boolean; note?: string; action?: ReactNode };

/** What there is to do today, old things first. */
function planOf({ review, words, lesson, quiz }: Today): Step[] {
  return [
    ...(review.waits || review.done ? [{ title: t(reviewNames[review.kind]), detail: t("See what you still know."), done: review.done }] : []),
    ...(words ? [{ title: t("New words"), detail: <EnglishName>{words.topic}</EnglishName>, done: words.left === 0, note: t("{n}/{all} words", { n: words.total - words.left, all: words.total }) }] : []),
    ...(lesson ? [{ title: t("New lesson"), detail: tName(lesson.title), done: lesson.done, note: `· ${tName(lesson.title)}` }] : []),
    ...(quiz ? [{ title: t("Quick check"), detail: tName(quiz.title), done: false }] : []),
  ];
}

function Steps({ title, steps, next }: { title: string; steps: Step[]; next: number }) {
  return (
    <section aria-label={title}>
      <ol className="path across">
        {steps.map(({ title, detail, done, action }, index) => (
          <li key={title} className={done ? "done" : ""} aria-current={index === next ? "step" : undefined}>
            <strong>{title}</strong>
            {done && <span className="hidden">{t(" (done)")}</span>}
            <span className="soft">{detail}</span>
            {action}
          </li>
        ))}
      </ol>
    </section>
  );
}
