import { useRef } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { act } from "../../../shared/notify";
import { useAsk } from "../../../shared/components/use-ask";
import { QuestionEditor } from "../components/QuestionEditor";
import { Report } from "../components/Report";
import { useData } from "../use-data";
import "../admin.css";

type Paper = { id: number; title: string; state: "review" | "published"; questions: { id: number; number: number; problems: string[]; explained: boolean }[] };

/** Doubts from the comparison in the server's compare.ts and listening.ts. Every other problem means something is missing. */
const isDoubt = (problem: string) => /^(Two readings|The answer key says|The answer key was not clear\. The (explanation|script)|Only |The book and the script|The script file)/.test(problem);

/** The report of one paper, and the question the admin opened. */
export function Review() {
  const { testId } = useParams();
  const [params, setParams] = useSearchParams();
  const { data: paper, error, load } = useData<Paper>(`/api/admin/tests/${testId}`);
  const [ask, popup] = useAsk();
  const mayLeave = useRef<() => Promise<boolean>>(undefined);
  if (!paper) return <p className="error" role="alert">{error}</p>;

  const open = paper.questions.find((question) => String(question.number) === params.get("question"));
  const red = paper.questions.filter((question) => question.problems.length);
  const show = (number?: number) => setParams(number ? { question: String(number) } : {});

  async function publish(path: "publish" | "take-back") {
    const { title } = paper!;
    if (!(await ask(path === "publish"
      ? { title: "Publish this paper?", text: `Learners can use ${title} after this.`, action: "Publish" }
      : { title: "Take back this paper?", text: `Learners cannot open ${title} until you publish it again.`, action: "Take back" }))) return;
    await act(`/api/admin/tests/${testId}/${path}`, {}, path === "publish" ? `${title} is published.` : `Learners no longer see ${title}.`);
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
      {popup}
      <div className="row-line">
        <div className="title-line">
          <Link className="back" to="/admin/papers" aria-label="Back to papers" title="Back to papers">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 5.5 4.5 12l6.5 6.5" /></svg>
          </Link>
          <h1>{paper.title}</h1>
        </div>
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
      <p className="error" role="alert">{error}</p>
      <nav className="numbers" aria-label="Questions">
        {paper.questions.map(({ number, problems }) => (
          <button key={number} className={problems.length ? "red" : undefined} aria-current={open?.number === number ? "true" : undefined}
            aria-label={`Question ${number}${problems.length ? ", to check" : ""}`} onClick={async () => { if (!mayLeave.current || (await mayLeave.current())) show(number); }}>
            {number}
          </button>
        ))}
      </nav>
      {open ? (
        <QuestionEditor mayLeave={mayLeave} key={open.id} id={open.id} onSaved={handleSaved} onClose={() => show()} />
      ) : (
        <>
          <Report title="Missing" questions={missing} onOpen={({ number }) => show(number)} />
          <Report title="Please check" questions={doubts} onOpen={({ number }) => show(number)} />
          {red.length === 0 && <p>Every question is checked. Click a number to read one.</p>}
        </>
      )}
    </>
  );
}
