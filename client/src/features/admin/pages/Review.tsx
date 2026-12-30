import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { post } from "../../../shared/api";
import { QuestionEditor } from "../components/QuestionEditor";
import { useData } from "../use-data";
import "../admin.css";

type Paper = { id: number; title: string; state: "review" | "published"; questions: { id: number; number: number; problems: string[]; explained: boolean }[] };

/** Doubts from the comparison in the server's compare.ts. Every other problem means something is missing. */
const isDoubt = (problem: string) => /^(Two readings|The answer key says|The answer key was not clear\. The explanation|Only one)/.test(problem);

/** The report of one paper, and the question the admin opened. */
export function Review() {
  const { testId } = useParams();
  const [params, setParams] = useSearchParams();
  const { data: paper, error, load } = useData<Paper>(`/api/admin/tests/${testId}`);
  const [message, setMessage] = useState("");
  if (!paper) return <p className="error" role="alert">{error}</p>;

  const open = paper.questions.find((question) => String(question.number) === params.get("question"));
  const red = paper.questions.filter((question) => question.problems.length);
  const show = (number?: number) => {
    setParams(number ? { question: String(number) } : {});
    setMessage("");
  };

  async function publish(path: "publish" | "take-back") {
    const { status, data } = await post<{ error: string }>(`/api/admin/tests/${testId}/${path}`, {});
    setMessage(status === 204 ? "" : (data?.error ?? "We could not do that. Try again in a moment."));
    await load();
  }

  async function handleSaved() {
    await load();
    const next = red.find((question) => question.number > open!.number) ?? red.find((question) => question !== open);
    show(next?.number);
  }

  const missing = red.filter((question) => !question.problems.every(isDoubt));
  const doubts = red.filter((question) => question.problems.every(isDoubt));

  return (
    <>
      <title>{`${paper.title} - LuckySwan admin`}</title>
      <p><Link to="/admin/papers">All papers</Link></p>
      <div className="row-line">
        <h1>{paper.title}</h1>
        {paper.state === "published" ? (
          <button onClick={() => publish("take-back")}>Take back</button>
        ) : (
          <button className="main" disabled={red.length > 0} onClick={() => publish("publish")}>Publish</button>
        )}
      </div>
      <p className={paper.state === "published" ? "success" : "soft"}>
        {paper.state === "published" ? "This paper is published." : `${paper.questions.length - red.length} of ${paper.questions.length} questions look right.`}
        {red.length > 0 && " Check the red ones, then publish."}
      </p>
      <p className="soft">{paper.questions.filter((question) => question.explained).length} of {paper.questions.length} questions have an explanation.</p>
      <p className="error" role="alert">{message || error}</p>
      <nav className="numbers" aria-label="Questions">
        {paper.questions.map(({ number, problems }) => (
          <button key={number} className={problems.length ? "red" : undefined} aria-current={open?.number === number ? "true" : undefined}
            aria-label={`Question ${number}${problems.length ? ", to check" : ""}`} onClick={() => show(number)}>
            {number}
          </button>
        ))}
      </nav>
      {open ? (
        <QuestionEditor key={open.id} id={open.id} onSaved={handleSaved} onClose={() => show()} />
      ) : (
        <>
          <Report title="Missing" questions={missing} onOpen={show} />
          <Report title="Please check" questions={doubts} onOpen={show} />
          {red.length === 0 && <p>Every question is checked. Click a number to read one.</p>}
        </>
      )}
    </>
  );
}

function Report({ title, questions, onOpen }: { title: string; questions: Paper["questions"]; onOpen: (number: number) => void }) {
  if (!questions.length) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul className="rows report">
        {questions.map(({ number, problems }) => (
          <li key={number}>
            <strong>{number}</strong>
            <span>{problems.map((problem) => <span key={problem} className="problem">{problem}</span>)}</span>
            <button onClick={() => onOpen(number)}>Check</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
