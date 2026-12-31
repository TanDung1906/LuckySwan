import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router";
import { post } from "../../shared/api";
import type { UserContext } from "../../shared/user";
import lake from "./assets/lake.svg";
import swanFamily from "./assets/swan-family.svg";
import { ChooseCertificate } from "./components/ChooseCertificate";
import "./home.css";

export function Home() {
  const { user, setUser } = useOutletContext<UserContext>();
  const { name, certificate, askedCertificate, testDone } = user;
  const [choosing, setChoosing] = useState(!certificate && !askedCertificate);

  // The pop-up opens by itself once per account. After that, only the buttons open it.
  useEffect(() => {
    if (askedCertificate) return;
    post("/api/certificates/asked", {});
    setUser({ ...user, askedCertificate: true });
  }, []);

  const steps = [
    { title: "Choose a certificate", detail: certificate ?? "TOEIC first, IELTS later." },
    { title: "Take a placement test", detail: "Find out your level and your weak parts." },
    { title: "Set your goal", detail: "Pick a score and a date." },
    { title: "Practice every day", detail: "More questions from your weak parts." },
  ];
  // shortcut: knows only the first two steps, count the others once goals are saved
  const current = !certificate ? 0 : testDone ? 2 : 1;

  return (
    <>
      <title>Today - LuckySwan</title>
      <div className="lake">
        <img className="lake-scene" src={lake} alt="" />
        <div className="wrap">
          <div className="lake-swan" style={{ left: `calc((100% - var(--swan)) * ${current / (steps.length - 1)})` }}>
            <img src={swanFamily} alt="" />
          </div>
        </div>
      </div>
      <main className="wrap home">
        <section>
          <p>Hello, {name}</p>
          {certificate && testDone ? (
            <>
              <h1>You know your {certificate} level</h1>
              <p className="soft">Now learn one small lesson at a time.</p>
              <Link className="button main" to="/learn">Learn</Link>
              <Link className="button" to="/words">Words of today</Link>
              <p className="home-result"><Link to="/placement-test">See your result</Link></p>
            </>
          ) : certificate ? (
            <>
              <h1>Find your {certificate} level</h1>
              <p className="soft">Take a real test. Then we know what you should practice first.</p>
              <Link className="button main" to="/placement-test">Take the placement test</Link>
              <button type="button" onClick={() => setChoosing(true)}>Change certificate</button>
            </>
          ) : (
            <>
              <h1>What do you want to study for?</h1>
              <p className="soft">Choose a certificate to start.</p>
              <button type="button" className="main" onClick={() => setChoosing(true)}>Choose a certificate</button>
            </>
          )}
        </section>
        <section>
          <h2>Your path</h2>
          <ol className="path">
            {steps.map(({ title, detail }, index) => (
              <li key={title} className={index < current ? "done" : ""} aria-current={index === current ? "step" : undefined}>
                <strong>{title}</strong>
                {index < current && <span className="hidden"> (done)</span>}
                <span className="soft">{detail}</span>
              </li>
            ))}
          </ol>
        </section>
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
