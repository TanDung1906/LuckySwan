import { useState } from "react";
import { Link } from "react-router";
import { DucklingFromSide, RunningDuckling } from "../../shared/components/Cygnet";
import { EnglishName } from "../../shared/components/EnglishName";
import { SearchBox } from "../../shared/components/SearchBox";
import { Listen } from "./Example";
import type { FoundWord, Topic } from "./gap";
import { Lily } from "../../shared/components/Lily";
import { useLoad } from "./use-load";
import { t, tName } from "../../shared/language";
import "./learn.css";

// shortcut: five topics in each stage, one person from the first job ad to a better job. Move the groups to the database when IELTS gets its own.
const groups = ["Finding a job", "The first week", "Everyday work", "Meetings and projects", "Customers", "Money", "Business trips", "Life and moving up"];

/** All topics in the order they are learned, one for each day. Only their names stay in English. */
export function WordsPath() {
  const { data, failed } = useLoad<{ topics: Topic[]; today: number | null; due: number }>("/api/words");
  const [search, setSearch] = useState("");
  if (failed) return <p className="wrap error" role="alert">{t("We could not load your words. Refresh to try again.")}</p>;
  if (!data) return <div className="loading" role="status"><RunningDuckling />{t("Loading your words...")}</div>;

  const { topics, today, due } = data;
  const sum = (key: "learned" | "known") => topics.reduce((total, topic) => total + topic[key], 0);
  const now = topics.find((topic) => topic.number === today);
  const left = now ? now.total - now.learned : 0;
  return (
    <main className="wrap learn">
      <title>{`${t("Words")} - LuckySwan`}</title>
      <div className="learn-top">
        <div>
          <h1>{t("Words")}</h1>
          <p className="soft">{t("One topic a day. Words you learned come back at the right time, so you remember them.")}</p>
          {sum("learned") > 0 && <p>{t("Words learned: {n}. You know {known} well.", { n: sum("learned"), known: sum("known") })}</p>}
        </div>
        {now && (
          <div className="learn-next">
            <p><span className="soft">{t("Today: {n} new words · {due} to review", { n: left, due })}</span><strong><EnglishName>{now.topic}</EnglishName></strong></p>
            {due > 0 && <Link className="button" to="/today">{t("Review")}</Link>}
            <Link className={left ? "button main" : "button"} to={`/words/${now.number}`}>{left ? t("Start") : t("See again")}</Link>
          </div>
        )}
      </div>
      {topics.length === 0 ? <p>{t("There are no words here yet.")}</p> : (
        <>
          <div className="find-word"><SearchBox label={t("Find a word, in English or Vietnamese")} placeholder={t("Try airport, or sân bay")} onSearch={setSearch} /></div>
          {search ? <Found key={search} text={search} /> : groups.map((name, index) => {
            const own = topics.slice(index * 5, index * 5 + 5);
            const done = own.filter((topic) => topic.learned === topic.total).length;
            return own.length > 0 && (
              <details key={name} className="topic-group" open={own.some((topic) => topic.number === today)}>
                <summary><i>{index + 1}</i><h2><EnglishName>{name}</EnglishName></h2><span className={done ? "done" : "soft"}>{t("{n} of {all} topics", { n: done, all: own.length })}</span></summary>
                <ol className="topics">{own.map((topic) => <TopicLink key={topic.number} topic={topic} isToday={topic.number === today} />)}</ol>
              </details>
            );
          })}
        </>
      )}
    </main>
  );
}

function TopicLink({ topic: { number, topic, total, learned, known }, isToday }: { topic: Topic; isToday: boolean }) {
  return (
    <li aria-current={isToday ? "step" : undefined}>
      <Link to={`/words/${number}`}>
        <Lily state={known === total ? "known" : learned ? "once" : "new"} />
        <span><EnglishName>{topic}</EnglishName>{learned > 0 && <small className="soft">{known ? t("{n} of {all} known", { n: known, all: total }) : t("{n} of {all} learned", { n: learned, all: total })}</small>}</span>
        {isToday && <svg className="pad-duck" viewBox="-6 -22 86 86" aria-hidden="true"><DucklingFromSide /></svg>}
      </Link>
    </li>
  );
}

/** What the learner looked up. */
function Found({ text }: { text: string }) {
  const { data, failed } = useLoad<{ words: FoundWord[] }>(`/api/words/find?text=${encodeURIComponent(text)}`);
  if (failed) return <p className="error" role="alert">{t("We could not load these words. Refresh to try again.")}</p>;
  if (!data) return null;
  if (!data.words.length) return <p role="status">{t("We do not have this word yet.")}</p>;
  return (
    <ul className="word-list">
      {data.words.map(({ id, word, kind, sound, meaning, topic, number, state }) => (
        <li key={id}>
          <Lily state={state} />
          <div>
            <p><strong lang="en">{word}</strong> <Listen text={word} label={t("Listen to {word}", { word })} sound={`/api/words/${id}/word`} /> <span className="soft">{tName(kind)} {sound}</span></p>
            <p lang="vi">{meaning}</p>
          </div>
          <Link className="button small" to={`/words/${number}`}><EnglishName>{topic}</EnglishName></Link>
        </li>
      ))}
    </ul>
  );
}
