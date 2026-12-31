import { useEffect, useRef, useState } from "react";
import { Link, useOutletContext, useSearchParams } from "react-router";
import { DucklingFromSide, RunningDuckling } from "../../shared/components/Cygnet";
import type { UserContext } from "../../shared/user";
import { Lily } from "./Lily";
import { levels, stages } from "./stages";
import type { LessonItem } from "./types";
import "./learn.css";

const words = { new: "new", once: "learned once", known: "known" };

/** The way to the exam on the left, the lessons of one stage on the pond. */
export function Learn() {
  const { user } = useOutletContext<UserContext>();
  const [data, setData] = useState<{ lessons: LessonItem[]; level: number; next: number | null }>();
  const [error, setError] = useState("");
  const [search, setSearch] = useSearchParams();
  const list = useRef<HTMLOListElement>(null);

  const asked = search.get("level");
  useEffect(() => {
    fetch(`/api/lessons${asked ? `?level=${encodeURIComponent(asked)}` : ""}`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`Status ${response.status}`))))
      .then(setData)
      .catch(() => setError("We could not load the lessons. Refresh to try again."));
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
    if (row && button) row.scrollLeft += button.getBoundingClientRect().left - row.getBoundingClientRect().left - 60;
  }, [data, open]);

  if (!data) return error ? <p className="wrap error" role="alert">{error}</p> : <div className="loading" role="status"><RunningDuckling />Loading your lessons...</div>;
  if (!all.length) {
    return (
      <main className="wrap not-ready">
        <title>Learn - LuckySwan</title>
        <h1>There are no lessons here yet</h1>
        <p className="soft">{user.certificate ? `We are still preparing the ${user.certificate} lessons.` : "Choose a certificate first."}</p>
        <Link className="button main" to="/">Back to Today</Link>
      </main>
    );
  }

  const inStage = (stage: number) => lessons.filter((lesson) => lesson.stage === stage);
  const isDone = (stage: number) => (stage === 1 ? user.testDone : inStage(stage).length > 0 && inStage(stage).every((lesson) => lesson.state === "known"));
  const shown = inStage(open);
  const ready = shown.filter((lesson) => lesson.ready).length;
  const { name, about, link } = stages[open];

  return (
    <main className="wrap learn">
      <title>Learn - LuckySwan</title>
      <div className="learn-top">
        <h1>Learn</h1>
        {next ? (
          <div className="learn-next">
            <p><span className="soft">{next.due ? "Time to review" : "Next lesson"}</span><strong>{next.title}</strong></p>
            <Link className="button main" to={`/learn/${next.id}`}>{next.due ? "Review" : "Start"}</Link>
          </div>
        ) : <p className="soft">Nothing to review today. Come back tomorrow.</p>}
      </div>
      <div className="levels">
        <div role="group" aria-label="Your score now and your goal">
          {levels.map(({ name, score }, index) => (
            <button key={name} type="button" aria-pressed={index + 1 === level} onClick={() => setSearch({ level: String(index + 1) }, { replace: true })}>{name}<small>{score}</small></button>
          ))}
        </div>
        <p className="soft">{levels[level - 1].about}</p>
      </div>
      <div className="learn-body">
        <ol className="stages" ref={list}>
          {inLevel.map((index, place) => ({ stage: stages[index], index, place })).map(({ stage, index, place }) => (
            <li key={stage.name} className={isDone(index) ? "done" : index === current ? "now" : ""}>
              <button type="button" aria-pressed={index === open} aria-label={`${stage.name}${isDone(index) ? ", done" : ""}`} onClick={() => setSearch({ level: String(level), stage: String(index) }, { replace: true })}>
                <i>{isDone(index) ? "✓" : place + 1}</i>
                <span>{stage.name}</span>
                {index === current && <svg viewBox="-6 -22 86 86" aria-hidden="true"><DucklingFromSide /></svg>}
              </button>
            </li>
          ))}
        </ol>
        <section className="pond" aria-labelledby="stage">
          <div className="pond-top">
            <h2 id="stage">{name}</h2>
            {ready > 0 && <span>{shown.filter((lesson) => lesson.state === "known").length} of {shown.length} known</span>}
          </div>
          <p>{about}</p>
          {link && <Link className="button main" to={link.to}>{link.text}</Link>}
          {shown.length > 0 && (ready > 0 ? (
            <div className="legend soft">
              <span><Lily state="new" />New</span><span><Lily state="once" />Learned once</span><span><Lily state="known" />Known</span>
              {ready < shown.length && <span>{ready} {ready === 1 ? "lesson is" : "lessons are"} ready, more will come.</span>}
            </div>
          ) : <p className="soft">We are still writing these lessons.</p>)}
          {[...new Set(shown.map((lesson) => lesson.group))].map((group) => (
            <div className="pads-group" key={group}>
              <h3>{group}</h3>
              <ul className="pads">
                {shown.filter((lesson) => lesson.group === group).map((lesson) => (
                  <li key={lesson.id}>
                    {lesson.ready ? (
                      <Link className={lesson.id === data.next ? "pad next-one" : "pad"} to={`/learn/${lesson.id}`}>
                        <Lily state={lesson.state} />
                        <span>{lesson.title}{lesson.due && <small>Review today</small>}<span className="hidden">, {words[lesson.state]}</span></span>
                      </Link>
                    ) : <span className="pad"><Lily state="new" /><span>{lesson.title}<span className="hidden">, not ready yet</span></span></span>}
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
