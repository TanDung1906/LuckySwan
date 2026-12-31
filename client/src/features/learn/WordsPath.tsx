import { Link } from "react-router";
import { DucklingFromSide, RunningDuckling } from "../../shared/components/Cygnet";
import type { Topic } from "./gap";
import { useLoad } from "./use-load";
import { t, tName } from "../../shared/language";
import "./learn.css";

/** All topics in the order they are learned, one for each day. */
export function WordsPath() {
  const { data, failed } = useLoad<{ topics: Topic[]; today: number | null }>("/api/words");
  if (failed) return <p className="wrap error" role="alert">{t("We could not load your words. Refresh to try again.")}</p>;
  if (!data) return <div className="loading" role="status"><RunningDuckling />{t("Loading your words...")}</div>;

  const { topics, today } = data;
  const sum = (key: "learned" | "known") => topics.reduce((total, topic) => total + topic[key], 0);
  const now = topics.find((topic) => topic.number === today);
  const isDone = now?.learned === now?.total;
  return (
    <main className="wrap learn">
      <title>{`${t("Words")} - LuckySwan`}</title>
      <div className="learn-top">
        <div>
          <h1>{t("Words")}</h1>
          <p className="soft">{t("One topic a day. Each word comes back after 1, 3, 7, 16 and 35 days.")}</p>
        </div>
        {now && (
          <div className="learn-next">
            <p><span className="soft">{isDone ? t("Done today") : t("Topic of today")}</span><strong>{tName(now.topic)}</strong></p>
            <Link className={isDone ? "button" : "button main"} to={`/words/${now.number}`}>{isDone ? t("See again") : t("Start")}</Link>
          </div>
        )}
      </div>
      {topics.length === 0 ? <p>{t("There are no words here yet.")}</p> : (
        <>
          {sum("learned") > 0 && <p>{t("Words learned: {n}. You know {known} well.", { n: sum("learned"), known: sum("known") })}</p>}
          <ol className="topics">
            {topics.map(({ number, topic, total, learned }) => (
              <li key={number} className={learned === total ? "done" : ""} aria-current={number === today ? "step" : undefined}>
                <Link to={`/words/${number}`}>
                  <i>{learned === total ? "✓" : number}</i>
                  <span>{tName(topic)}<small className="soft">{learned === total ? t("Learned") : learned ? t("{n} of {all}", { n: learned, all: total }) : t("{n} words", { n: total })}</small></span>
                  {number === today && <svg viewBox="-6 -22 86 86" aria-hidden="true"><DucklingFromSide /></svg>}
                </Link>
              </li>
            ))}
          </ol>
        </>
      )}
    </main>
  );
}
