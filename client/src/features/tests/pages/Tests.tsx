import { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext, useSearchParams } from "react-router";
import { RunningDuckling } from "../../../shared/components/Cygnet";
import { useAsk } from "../../../shared/components/use-ask";
import type { UserContext } from "../../../shared/user";
import { examQuestion, goOnQuestion, start } from "../start";
import type { Paper } from "../types";
import "../tests.css";

const topics: Record<string, string> = {
  "Part 1": "Pictures", "Part 2": "Replies", "Part 3": "Conversations", "Part 4": "Talks",
  "Part 5": "Sentences", "Part 6": "Gaps in a text", "Part 7": "Reading texts",
};

/** Every paper as one line of an answer sheet: a bubble for each part, and one for the exam. */
export function Tests() {
  const { user } = useOutletContext<UserContext>();
  const navigate = useNavigate();
  const [papers, setPapers] = useState<Paper[]>();
  const [error, setError] = useState("");
  const [search, setSearch] = useSearchParams();
  const [ask, popup] = useAsk();
  const section = search.get("skill") === "reading" ? "reading" : "listening";

  useEffect(() => {
    fetch("/api/tests")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`Status ${response.status}`))))
      .then((data) => setPapers(data.tests))
      .catch(() => setError("We could not load the tests. Refresh to try again."));
  }, []);

  async function open(paper: Paper, part: Paper["parts"][number] | null) {
    const work = part ?? paper.exam;
    if (!work.open && work.last) return navigate(`/tests/${work.last.id}`);
    if (!part && !(await ask((work.open ? goOnQuestion : examQuestion)(paper.section)))) return;
    const page = await start(paper.id, part?.name ?? null, work.open);
    if (page) navigate(page);
  }

  const shown = papers?.filter((paper) => paper.section === section) ?? [];
  const books = [...new Set(shown.map((paper) => paper.book))];
  return (
    <main className="wrap tests">
      <title>Tests - LuckySwan</title>
      {popup}
      <p className="error" role="alert">{error}</p>
      {!papers && !error && <div className="loading" role="status"><RunningDuckling />Loading the tests...</div>}
      {papers?.length === 0 && (
        <>
          <h1>There are no tests here yet</h1>
          <p className="soft">{user.certificate ? `We are still preparing the ${user.certificate} tests.` : "Choose a certificate first."}</p>
          <Link className="button main" to="/">Back to Today</Link>
        </>
      )}
      {papers && papers.length > 0 && (
        <>
          <div className="tests-top">
            <div>
              <h1>Tests</h1>
              <p className="soft">A part shows each answer at once. The exam is timed and shows them at the end.</p>
            </div>
            <div className="skills" role="group" aria-label="Skill">
              {(["listening", "reading"] as const).map((skill) => (
                <button key={skill} type="button" aria-pressed={section === skill} onClick={() => setSearch({ skill }, { replace: true })}>
                  {skill === "listening" ? "Listening" : "Reading"}
                </button>
              ))}
            </div>
          </div>
          {books.map((book) => {
            const own = shown.filter((paper) => paper.book === book);
            const parts = [...new Set(own.flatMap((paper) => paper.parts.map((part) => part.name)))].sort();
            return (
              <div className="tests-table" key={book}>
                <table>
                  <caption>{book}</caption>
                  <thead>
                    <tr>
                      <td />
                      {parts.map((part) => <th key={part} scope="col">{part}<span className="soft">{topics[part]}</span></th>)}
                      <th scope="col">Exam<span className="soft">{section === "listening" ? "45 minutes" : "75 minutes"}</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {own.map((paper) => (
                      <tr key={paper.id}>
                        <th scope="row">Test {paper.number}</th>
                        {parts.map((name) => {
                          const part = paper.parts.find((one) => one.name === name);
                          return <td key={name}>{part && <Bubble label={`Test ${paper.number} ${name}`} work={part} result={part.last && `${part.last.correct}/${part.total}`} onClick={() => open(paper, part)} />}</td>;
                        })}
                        <td><Bubble label={`Test ${paper.number} exam`} work={paper.exam} result={paper.exam.last && String(paper.exam.last.score)} onClick={() => open(paper, null)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </>
      )}
    </main>
  );
}

function Bubble({ label, work, result, onClick }: { label: string; work: { open: boolean }; result: string | null; onClick: () => void }) {
  const text = work.open ? "Go on" : result;
  return (
    <button type="button" className={work.open ? "bubble open" : result ? "bubble filled" : "bubble"} aria-label={`${label}, ${work.open ? "go on" : result ? `last result ${result}` : "start"}`} onClick={onClick}>
      {text ?? <svg viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1v12l10-6z" /></svg>}
    </button>
  );
}
