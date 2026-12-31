import { Link } from "react-router";
import { DucklingFromSide } from "../../../shared/components/Cygnet";
import { t, type Text } from "../../../shared/language";
import { levels } from "../../../shared/stages";
import type { Today } from "../../../shared/today";
import { nextStop } from "../growth";

const days: Text[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** On the sand: today, this week and the level. It counts small things only, never how much the whole course has left. */
export function Progress({ progress, tasks }: { progress: Today["progress"]; tasks: { title: string; done?: boolean; note?: string }[] }) {
  const { best, level, lessons, words, today, studied, done } = progress;
  const monday = today - ((today + 5) % 7);
  const thisWeek = studied.filter((day) => day >= monday).length;
  const stop = nextStop(best?.total ?? 0);
  return (
    <section className="sand" aria-label={t("Your progress")}>
      <div className="wrap stats">
        <div>
          <h2>{t("Today")}<span>{tasks.filter((task) => task.done).length}/{tasks.length}</span></h2>
          <ul className="tasks">
            {tasks.map(({ title, done, note }) => (
              <li key={title}>
                {done ? <Duckling /> : <Egg />}
                <span>{title} {note && <small>{note}</small>}</span>
                {done && <span className="hidden">{t(" (done)")}</span>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t("This week")}<span>{thisWeek}/7</span></h2>
          <ol className="week">
            {days.map((name, index) => {
              const day = monday + index;
              const isDone = done.includes(day);
              const isStudied = studied.includes(day);
              return (
                <li key={name} className={isStudied ? "studied" : ""} aria-current={day === today ? "date" : undefined}>
                  {isDone ? <Duckling /> : <Footprint />}
                  {t(name)}
                  {isStudied && <span className="hidden">{isDone ? t(", finished") : t(", studied")}</span>}
                </li>
              );
            })}
          </ol>
        </div>
        <div>
          <h2>{t(levels[level - 1].name)}</h2>
          <p>
            {best && <><Link to={`/tests/${best.id}`}>{t("{n} points", { n: best.total })}</Link>{best.more > 0 && t(", {n} more than your first test", { n: best.more })}. </>}
            {stop && `${t("Next stop: {n}", { n: stop })}.`}
            {!best && <Link className="button small" to="/tests">{t("Take a test")}</Link>}
          </p>
          {studied.length > 0 && <p>{t("Learned so far:")} <Link to="/words">{t("{n} words", { n: words })}</Link>, <Link to="/learn">{t("{n} lessons", { n: lessons })}</Link>.</p>}
        </div>
      </div>
    </section>
  );
}

/** Every finished thing hatches. */
const Duckling = () => <svg viewBox="-6 -22 86 86" aria-hidden="true"><DucklingFromSide /></svg>;

/** Not done yet: an egg like the ones in the nest. */
const Egg = () => (
  <svg viewBox="-38 -48 76 96" aria-hidden="true">
    <path d="M0 -44C20 -44 33 -12 33 10C33 32 18 44 0 44S-33 32 -33 10C-33 -12 -20 -44 0 -44Z" fill="#fffaf0" stroke="#d9b08c" strokeWidth="5" />
    <g fill="#ffc3d3"><circle cx="-12" cy="-14" r="6" /><circle cx="13" cy="4" r="7" /><circle cx="-10" cy="22" r="5" /></g>
  </svg>
);

/** It walks to the right, one step for each day. */
function Footprint() {
  return <svg className="footprint" viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate(18 12 12)" d="M12 21.5C10.3 21.5 9.8 20 10.2 18.5L3 9.5C1.8 7.8 3.5 6 5.3 7L8.8 9.3L10.2 4C10.7 2 13.3 2 13.8 4L15.2 9.3L18.7 7C20.5 6 22.2 7.8 21 9.5L13.8 18.5C14.2 20 13.7 21.5 12 21.5Z" /></svg>;
}
