import { Link } from "react-router";
import { DucklingFromSide } from "../../../shared/components/Cygnet";
import { t, type Text } from "../../../shared/language";
import { levels } from "../../../shared/stages";
import type { Today } from "../../../shared/today";

const days: Text[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** The level, the days of this week, and how much is learned. Never how much is left. */
export function Progress({ progress }: { progress: Today["progress"] }) {
  const { best, level, lessons, words, today, studied, done } = progress;
  const monday = today - ((today + 5) % 7);
  return (
    <section className="my-progress" aria-label={t("Your progress")}>
      <div>
        <p className="my-level"><span className="soft">{t("Your level now")}</span><strong>{t(levels[level - 1].name)}</strong></p>
        {best ? <BestScore best={best} /> : <Link className="button small" to="/tests">{t("Take a test")}</Link>}
      </div>
      <ol className="week" aria-label={t("This week")}>
        {days.map((name, index) => {
          const day = monday + index;
          const isDone = done.includes(day);
          const isStudied = studied.includes(day);
          return (
            <li key={name} className={isStudied && !isDone ? "studied" : ""} aria-current={day === today ? "date" : undefined}>
              <i aria-hidden="true">{isDone && <svg viewBox="-6 -22 86 86"><DucklingFromSide /></svg>}</i>{t(name)}
              {isStudied && <span className="hidden">{isDone ? t(", finished") : t(", studied")}</span>}
            </li>
          );
        })}
      </ol>
      {studied.length > 0 && (
        <div className="progress-counts">
          <Count name="Words learned" n={words} to="/words" />
          <Count name="Lessons learned" n={lessons} to="/learn" />
        </div>
      )}
    </section>
  );
}

function BestScore({ best }: { best: NonNullable<Today["progress"]["best"]> }) {
  return (
    <Link className="progress-score" to={`/tests/${best.id}`}>
      <strong>{best.total}</strong>
      <span>{best.more > 0 ? t("of 990, {n} more than your first test", { n: best.more }) : t("of 990")}</span>
    </Link>
  );
}

function Count({ name, n, to }: { name: Text; n: number; to: string }) {
  return <Link className="progress-count" to={to}><strong>{n}</strong>{t(name)}</Link>;
}
