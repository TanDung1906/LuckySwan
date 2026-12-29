import { Link, useOutletContext } from "react-router";
import lake from "./assets/lake.svg";
import swanFamily from "./assets/swan-family.svg";
import "./home.css";
import { sample } from "./sample";

const { startScore, score, goalScore, questionsToday, streak, skills } = sample;
const progress = Math.min(1, Math.max(0, (score - startScore) / (goalScore - startScore)));

/** The last seven days, today last. */
function lastWeek() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - 6 + index);
    const daysAgo = 6 - index;
    return {
      name: date.toLocaleDateString("en", { weekday: "short" }),
      done: daysAgo > 0 && daysAgo <= streak,
    };
  });
}

export function Home() {
  const name = useOutletContext<string>();

  return (
    <>
      <title>Today - LuckySwan</title>
      <div className="lake">
        <img className="lake-scene" src={lake} alt="" />
        <div className="wrap">
          <span className="lake-start">Start {startScore}</span>
          <div className="lake-swan" style={{ left: `calc((100% - var(--swan)) * ${progress})` }}>
            <img src={swanFamily} alt="" />
            <span>{score} now</span>
          </div>
          <span className="lake-goal">Goal {goalScore}</span>
        </div>
      </div>
      <main className="wrap home">
        <section>
          <p>Hello, {name}</p>
          <h1>{questionsToday} questions for today</h1>
          <p className="soft">Mostly {skills[0].name}, your weakest part.</p>
          <Link className="button main" to="/practice">Start practice</Link>
          <p className="soft">These are sample numbers. Yours appear after your first test.</p>
        </section>
        <section>
          <h2>Your skills</h2>
          {skills.map((skill) => (
            <div className="skill" key={skill.name}>
              <span>{skill.name}</span>
              <div className="track"><i style={{ width: `${skill.correct}%` }} /></div>
              <span>{skill.correct}%</span>
            </div>
          ))}
        </section>
        <section>
          <h2>{streak} days in a row</h2>
          <div className="days" aria-hidden="true">
            {lastWeek().map((day) => (
              <span key={day.name}><i className={day.done ? "done" : ""} />{day.name}</span>
            ))}
          </div>
          <p className="soft">Practice today to make it {streak + 1}.</p>
        </section>
      </main>
    </>
  );
}
