import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { act } from "../../../shared/notify";
import { Cygnet } from "../../../shared/components/Cygnet";
import { Swan } from "../../../shared/components/Logo";
import { AddBook } from "../components/AddBook";
import { Line } from "../components/Line";
import { PublishAll } from "../components/PublishAll";
import { useAsk } from "../../../shared/components/use-ask";
import { JobProgress } from "../job";
import { useData } from "../use-data";
import { type PaperState, stateWords } from "../words";
import "../admin.css";

type Test = { id: number; number: number; section: string; state: PaperState; progress: string; problems: number; place: number | null };
type Book = { id: number; name: string; certificate: string; state: "working" | "stopped" | "failed" | "ready"; progress: string; tests: Test[] };

type Send = (path: string, done: string, body?: unknown) => Promise<void>;

/** The parts of an exam in exam order. A book shows a tab for each part it has. */
const parts = ["listening", "reading", "writing", "speaking"];

const removeWarning = ({ tests }: Book) =>
  `${tests.length ? `All its papers and questions are deleted, with everything you checked. ` : ""}You cannot undo this. The files in your own folder stay.`;

const isWorking = (book: Book) => book.state === "working" || book.tests.some((test) => test.state === "working");

/** ", 20 papers, 3 published, 1 to check", so a closed book still says what is left to do. */
function summaryOf(tests: Test[]) {
  if (!tests.length) return "";
  const published = tests.filter((test) => test.state === "published").length;
  const toCheck = tests.filter((test) => test.state === "review").length;
  return `, ${tests.length} papers${published ? `, ${published} published` : ""}${toCheck ? `, ${toCheck} to check` : ""}`;
}

export function Papers() {
  const { data, error, load } = useData<Book[]>("/api/admin/papers", (books) =>
    books.some(isWorking) ? 2000 : 5000, // also when nothing runs: the next test starts by itself
  );
  const { data: certificates } = useData<{ id: number; name: string }[]>("/api/certificates");
  const [params, setParams] = useSearchParams();
  const chosen = params.get("certificate") ?? "";

  async function send(path: string, done: string, body: unknown = {}) {
    await act(`/api/admin/${path}`, body, done);
    await load();
  }
  if (!data) return <p className="error" role="alert">{error}</p>;

  const shown = data.filter((book) => !chosen || book.certificate === chosen);
  return (
    <>
      <title>Papers - LuckySwan admin</title>
      <h1>Papers</h1>
      <p className="error" role="alert">{error}</p>
      <AddBook onAdded={load} />
      {data.length > 0 && (
        <div className="book-tools">
          <label className="filter">
            Show books for
            <select value={chosen} onChange={(event) => setParams(event.target.value ? { certificate: event.target.value } : {})}>
              <option value="">All certificates</option>
              {certificates?.map(({ id, name }) => <option key={id}>{name}</option>)}
            </select>
          </label>
          <Line books={data} send={send} />
        </div>
      )}
      {shown.map((book) => <BookSection key={book.id} book={book} isBusy={data.some(isWorking)} send={send} onPublished={load} />)}
      {data.length > 0 && !shown.length && <p className="soft">There are no {chosen} books yet.</p>}
    </>
  );
}

/** Like useState, and this browser tab remembers it, so the page looks the same when the admin comes back from a paper. */
function useKept(name: string, first: string) {
  const [value, setValue] = useState(() => sessionStorage.getItem(name) ?? first);
  const keep = (next: string) => {
    sessionStorage.setItem(name, next);
    setValue(next);
  };
  return [value, keep] as const;
}

type SectionProps = { book: Book; isBusy: boolean; send: Send; onPublished: () => Promise<void> };

/** One book. It starts closed, unless it still has to be read and needs its Stop or Continue button. */
function BookSection({ book, isBusy, send, onPublished }: SectionProps) {
  const [ask, popup] = useAsk();
  const [open, setOpen] = useKept(`book-${book.id}`, book.state === "ready" ? "closed" : "open");
  async function remove() {
    if (await ask({ title: `Remove ${book.name}?`, text: removeWarning(book), action: "Remove" })) send(`books/${book.id}/remove`, `${book.name} is removed.`);
  }
  async function stop() {
    if (await ask({ title: `Stop reading ${book.name}?`, text: "What is done stays. You can continue later.", action: "Stop" })) send(`books/${book.id}/stop`, `${book.name} is stopped.`);
  }
  return (
    <section className="book">
      <details open={open === "open"} onToggle={(event) => setOpen(event.currentTarget.open ? "open" : "closed")}>
        <summary><Swan /><h2>{book.name}</h2><span className="soft">{book.certificate}{summaryOf(book.tests)}</span></summary>
        {book.state !== "ready" && (
          <div className="row-line">
            {book.state === "working" ? <JobProgress table="books" id={book.id} text={book.progress} /> : (
              <p className={book.state === "failed" ? "error" : "soft"}>{book.state === "stopped" ? "Stopped. It continues from the same place." : book.progress}</p>
            )}
            {book.state === "working" ? (
              <button onClick={stop}>Stop</button>
            ) : (
              <button onClick={() => send(`books/${book.id}/continue`, `We are reading ${book.name} again.`)}>Continue</button>
            )}
          </div>
        )}
        {book.tests.length > 0 && (
          <p className="soft">Each egg is a scanned test. Make its questions, check the red ones, then publish.</p>
        )}
        {book.tests.length > 0 && <Parts book={book} isBusy={isBusy} send={send} onPublished={onPublished} />}
      </details>
      {/* Next to the summary, not in it: a button inside would also open the book. */}
      {!isWorking(book) && <button className="remove" aria-label={`Remove ${book.name}`} onClick={remove}>Remove</button>}
      {popup}
    </section>
  );
}

/** While other work is going, its buttons put tests in line. */
function Parts({ book, isBusy, send, onPublished }: SectionProps) {
  const { tests } = book;
  const [ask, popup] = useAsk();
  const shown = parts.filter((part) => tests.some((test) => test.section === part));
  const [current, setCurrent] = useKept(`book-${book.id}-part`, tests.find((test) => test.state === "working")?.section ?? shown[0]);
  const made = tests.filter((test) => test.section === current && test.state === "review");
  const unmade = tests.filter((test) => test.section === current && ["waiting", "stopped", "failed"].includes(test.state) && !(isBusy && test.place)).length;
  async function makeAll() {
    const isYes = await ask({ title: isBusy ? `Add ${unmade} tests to the line?` : `Make ${unmade} tests?`, text: "They are made one after another. This takes a while, and you can stop it.", action: isBusy ? "Add" : "Make" });
    if (isYes) send(`books/${book.id}/read-all`, `${unmade} tests are in line.`, { section: current });
  }
  return (
    <>
      {popup}
      <div className="parts">
        {shown.map((part) => {
          const own = tests.filter((test) => test.section === part);
          return (
            <button key={part} aria-pressed={part === current} onClick={() => setCurrent(part)}>
              {part} <span>{own.filter((test) => test.state === "published").length}/{own.length} published</span>
            </button>
          );
        })}
      </div>
      {unmade > 1 && (
        <div className="make-all">
          <button className="main" onClick={makeAll}>{isBusy ? `Add all ${unmade} tests to the line` : `Make all ${unmade} tests`}</button>
          <span className="soft">One after another. Stop also empties the line.</span>
        </div>
      )}
      <PublishAll key={current} red={made.reduce((sum, test) => sum + test.problems, 0)} onDone={onPublished}
        ready={made.filter((test) => !test.problems).map(({ id, number }) => ({ id, title: `${book.name} Test ${number} ${current[0].toUpperCase()}${current.slice(1)}` }))} />
      <ul className="papers">
        {tests.filter((test) => test.section === current).map((test) => <Paper key={test.id} test={test} isBusy={isBusy} send={send} />)}
      </ul>
    </>
  );
}

/** One test. It is an egg until it has questions, then a cygnet to check, then a swan when it is published. */
function Paper({ test, isBusy, send }: { test: Test; isBusy: boolean; send: Send }) {
  const { id, number, state, problems, progress, place } = test;
  const [ask, popup] = useAsk();
  async function stop() {
    if (await ask({ title: `Stop Test ${number}?`, text: "What is done stays. This also empties the line.", action: "Stop" })) send(`tests/${id}/stop`, `Test ${number} is stopped.`);
  }
  if (state === "working") {
    return (
      <li className="working row-line">
        {popup}
        <strong>Test {number}</strong>
        <JobProgress table="tests" id={id} text={progress} />
        <button onClick={stop}>Stop</button>
      </li>
    );
  }
  const isMade = state === "review" || state === "published";
  const colour = place ? "soft" : state === "failed" || (state === "review" && problems) ? "error" : state === "published" ? "success" : "soft";
  const action = !isMade && isBusy ? (place ? "Take out" : "Add to line") : { waiting: "Make questions", stopped: "Continue", failed: "Continue", review: problems ? "Check" : "Open", published: "Open" }[state];
  const content = (
    <>
      {state === "published" ? <Swan /> : isMade ? <Cygnet /> : <Egg />}
      <strong>Test {number}</strong>
      {(place || state !== "waiting") && <span className={colour}>{place ? `In line: ${place}` : progress || stateWords(state, problems)}</span>}
      <span className="action">{action}</span>
    </>
  );
  return (
    <li>
      {isMade ? <Link className="paper" to={`/admin/papers/${id}`}>{content}</Link> : (
        <button className="paper" onClick={() => send(`tests/${id}/${isBusy && place ? "leave-line" : "read"}`, isBusy ? `Test ${number} is ${place ? "out of" : "in"} the line.` : `We are making Test ${number}.`)}>{content}</button>
      )}
    </li>
  );
}

function Egg() {
  return (
    <svg className="egg" viewBox="0 0 48 60" aria-hidden="true">
      <path d="M24 5C35 5 44 23 44 36C44 49 35 56 24 56S4 49 4 36C4 23 13 5 24 5Z" fill="#fff" stroke="#c2255c" strokeWidth="2.5" />
      <g fill="#ffc3d3"><circle cx="17" cy="24" r="3.5" /><circle cx="31" cy="31" r="4.5" /><circle cx="16" cy="42" r="4" /><circle cx="30" cy="47" r="2.5" /></g>
    </svg>
  );
}
