import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Link, useOutletContext, useSearchParams } from "react-router";
import { DucklingFromSide, RunningDuckling } from "../../shared/components/Cygnet";
import type { UserContext } from "../../shared/user";
import { Lily } from "../../shared/components/Lily";
import { levels, parts, stages } from "../../shared/stages";
import type { LessonItem } from "./types";
import { t, tName, type Text } from "../../shared/language";
import "./learn.css";

const words: Record<LessonItem["state"], Text> = { new: "new", once: "learned once", known: "known" };

/** The way to the exam on the left, the lessons of one stage on the pond. */
export function Learn() {
  const { user } = useOutletContext<UserContext>();
  const [data, setData] = useState<{ lessons: LessonItem[]; level: number; open: number; next: number | null }>();
  const [error, setError] = useState("");
  const [search, setSearch] = useSearchParams();
  const list = useRef<HTMLDivElement>(null);

  const asked = search.get("level");
  useEffect(() => {
    fetch(`/api/lessons${asked ? `?level=${encodeURIComponent(asked)}` : ""}`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`Status ${response.status}`))))
      .then(setData)
      .catch(() => setError(t("We could not load the lessons. Refresh to try again.")));
  }, [asked]);

  const level = data?.level ?? 1;
  const all = data?.lessons ?? [];
  const lessons = all.filter((lesson) => lesson.level === level);
  const next = all.find((lesson) => lesson.id === data?.next);
  // A stage whose lessons are all in other levels is not shown.
  const inLevel = stages.map((_, index) => index).filter((stage) => lessons.some((lesson) => lesson.stage === stage) || !all.some((lesson) => lesson.stage === stage));
  const current = next?.level === level ? next.stage : 3;
  const chosen = Number(search.get("stage") ?? current);
  const open = inLevel.includes(chosen) ? chosen : current;
  // On a phone the stages are one long row.
  useEffect(() => {
    const row = list.current;
    const button = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row && button) row.scrollLeft += button.getBoundingClientRect().left - row.getBoundingClientRect().left - 130; // the name of the part stays in view
  }, [data, open]);

  if (!data) return error ? <p className="wrap error" role="alert">{error}</p> : <div className="loading" role="status"><RunningDuckling />{t("Loading your lessons...")}</div>;
  if (!all.length) {
    return (
      <main className="wrap not-ready">
        <title>{`${t("Learn")} - LuckySwan`}</title>
        <h1>{t("There are no lessons here yet")}</h1>
        <p className="soft">{user.certificate ? t("We are still preparing the {certificate} lessons.", { certificate: user.certificate }) : t("Choose a certificate first.")}</p>
        <Link className="button main" to="/">{t("Back to Today")}</Link>
      </main>
    );
  }

  const inStage = (stage: number) => lessons.filter((lesson) => lesson.stage === stage);
  const isDone = (stage: number) => (stage === 1 ? user.testDone : inStage(stage).length > 0 && inStage(stage).every((lesson) => lesson.state === "known"));
  const shown = inStage(open);
  const ready = shown.filter((lesson) => lesson.ready).length;
  const known = shown.filter((lesson) => lesson.state === "known").length;
  // Who knows the basics takes the first test. After it, the next stage with lessons.
  const after = inLevel.find((stage) => stage > open && inStage(stage).length > 0);
  const { name, about, link } = stages[open];

  return (
    <main className="wrap learn">
      <title>{`${t("Learn")} - LuckySwan`}</title>
      <div className="learn-top">
        <h1>{t("Learn")}</h1>
        {next ? (
          <div className="learn-next">
            <p><span className="soft">{next.due ? t("Time to review") : t("Next lesson")}</span><strong>{tName(next.title)}</strong></p>
            <Link className="button main" to={`/learn/${next.id}`}>{next.due ? t("Review") : t("Start")}</Link>
          </div>
        ) : <p className="soft">{t("Nothing to review today. Come back tomorrow.")}</p>}
      </div>
      <div className="levels">
        <div role="group" aria-label={t("Your score now and your goal")}>
          {levels.map(({ name, score }, index) => (
            <button key={name} type="button" disabled={index + 1 > data.open} aria-pressed={index + 1 === level} onClick={() => setSearch({ level: String(index + 1) }, { replace: true })}>{t(name)}{index + 1 > data.open && <Lock />}<small>{t(score)}</small></button>
          ))}
        </div>
        <p className="soft">{level === data.open && level < 4 ? <>{t("Learn every lesson here once to open the next level, or")} <Link to="/tests/level">{user.testDone ? t("pass the level-up test") : t("take a test")}</Link>.</> : t(levels[level - 1].about)}</p>
      </div>
      <div className="learn-body">
        <div className="stages" ref={list}>
          {parts.map(({ name, from, to }) => {
            const own = inLevel.filter((index) => index >= from && index <= to);
            return own.length > 0 && (
              <section key={name} aria-label={t(name)}>
                <h2>{t(name)}</h2>
                <ol start={inLevel.indexOf(own[0]) + 1}>
                  {own.map((index) => (
                    <li key={index} className={isDone(index) ? "done" : index === current ? "now" : ""}>
                      <button type="button" aria-pressed={index === open} aria-label={`${t(stages[index].name)}${isDone(index) ? t(", done") : ""}`} onClick={() => setSearch({ level: String(level), stage: String(index) }, { replace: true })}>
                        <i>{isDone(index) ? "✓" : inLevel.indexOf(index) + 1}</i>
                        <span>{t(stages[index].name)}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
        <section className="pond" aria-labelledby="stage">
          <div className="pond-top">
            <h2 id="stage">{t(name)}</h2>
            {ready > 0 && <span>{t("{n} of {all} known", { n: known, all: shown.length })}</span>}
          </div>
          {ready > 0 && <div className="bloom-bar" aria-hidden="true" style={{ "--done": known / shown.length } as CSSProperties}><Lily state={known === shown.length ? "known" : "once"} /></div>}
          <p>{t(about)} {open === 0 && (!user.testDone
            ? <Link className="button small" to="/tests/level">{t("Take the first test")}</Link>
            : after && <Link className="button small" to={`/learn?level=${level}&stage=${after}`} replace>{t("Go to {name}", { name: t(stages[after].name) })}</Link>)}</p>
          {link && <Link className="button main" to={link.to}>{t(link.text)}</Link>}
          {shown.length > 0 && (ready > 0 ? (
            <div className="legend soft">
              <span><Lily state="new" />{t("New")}</span><span><Lily state="once" />{t("Learned once")}</span><span><Lily state="known" />{t("Known")}</span>
              {ready < shown.length && <span>{t(ready === 1 ? "1 lesson is ready, more will come." : "{n} lessons are ready, more will come.", { n: ready })}</span>}
            </div>
          ) : <p className="soft">{t("We are still writing these lessons.")}</p>)}
          {[...new Set(shown.map((lesson) => lesson.group))].map((group) => (
            <div className="pads-group" key={group}>
              <h3>{tName(group)}</h3>
              <ul className="pads">
                {shown.filter((lesson) => lesson.group === group).map((lesson) => (
                  <li key={lesson.id}>
                    {lesson.ready ? (
                      <Link className={lesson.id === data.next ? "pad next-one" : "pad"} to={`/learn/${lesson.id}`}>
                        <Lily state={lesson.state} />
                        <span>{tName(lesson.title)}{lesson.due ? <small>{t("Review today")}</small> : lesson.id === data.next && <small>{t("Next lesson")}</small>}<span className="hidden">, {t(words[lesson.state])}</span></span>
                        {lesson.id === data.next && <svg className="pad-duck" viewBox="-6 -22 86 86" aria-hidden="true"><DucklingFromSide /></svg>}
                      </Link>
                    ) : <span className="pad"><Lily state="new" /><span>{tName(lesson.title)}<span className="hidden">{t(", not ready yet")}</span></span></span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

const Lock = () => <svg className="lock" viewBox="0 0 14 16" aria-hidden="true"><path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" /><rect x="1.5" y="7" width="11" height="8" rx="2.2" fill="currentColor" /></svg>;
