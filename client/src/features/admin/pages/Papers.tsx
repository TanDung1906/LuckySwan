import { useState } from "react";
import { Link } from "react-router";
import { post } from "../../../shared/api";
import { AddBook } from "../components/AddBook";
import { Progress } from "../components/Progress";
import { useData } from "../use-data";
import { type PaperState, stateWords } from "../words";
import "../admin.css";

type Test = { id: number; title: string; state: PaperState; progress: string; problems: number };
type Book = { id: number; name: string; state: "working" | "stopped" | "failed" | "ready"; progress: string; tests: Test[] };

const removeWarning = ({ name, tests }: Book) =>
  `Remove ${name}? ${tests.length ? `Its ${tests.length} tests and all their questions are deleted, with everything you checked. ` : ""}You cannot undo this. The files in your own folder stay.`;

export function Papers() {
  const { data, error, load } = useData<Book[]>("/api/admin/papers", (books) =>
    books.some((book) => book.state === "working" || book.tests.some((test) => test.state === "working")) ? 2000 : undefined,
  );
  const [problem, setProblem] = useState("");

  async function send(path: string, body: unknown = {}) {
    const { status, data: reply } = await post<{ error: string }>(`/api/admin/${path}`, body);
    setProblem(status === 204 ? "" : (reply?.error ?? "We could not do that. Try again in a moment."));
    await load();
  }
  if (!data) return <p className="error" role="alert">{error}</p>;

  return (
    <>
      <title>Papers - LuckySwan admin</title>
      <h1>Papers</h1>
      <p className="error" role="alert">{problem || error}</p>
      <AddBook onAdded={load} />
      {data.map((book) => (
        <section key={book.id}>
          <div className="row-line">
            <h2>{book.name}</h2>
            {book.state !== "working" && !book.tests.some((test) => test.state === "working") && (
              <button onClick={() => confirm(removeWarning(book)) && send(`books/${book.id}/remove`)}>Remove</button>
            )}
          </div>
          {book.state !== "ready" && (
            <div className="row-line">
              {book.state === "working" ? <Progress text={book.progress} /> : (
                <p className={book.state === "failed" ? "error" : "soft"}>{book.state === "stopped" ? "Stopped. It continues from the same place." : book.progress}</p>
              )}
              {book.state === "working" ? (
                <button onClick={() => send(`books/${book.id}/stop`)}>Stop</button>
              ) : (
                <button onClick={() => send(`books/${book.id}/continue`)}>Continue</button>
              )}
            </div>
          )}
          {book.tests.length > 0 && (
            <p className="soft">This book has {book.tests.length} tests. For each one: make the questions, check the red ones, then publish.</p>
          )}
          <ul className="rows">
            {book.tests.map((test) => (
              <li key={test.id}>
                <span>{test.title}</span>
                {test.state === "working" ? <Progress text={test.progress} /> : <span className={test.state === "failed" || (test.state === "review" && test.problems) ? "error" : test.state === "published" ? "success" : "soft"}>
                  {test.progress || stateWords(test.state, test.problems)}
                </span>}
                {test.state === "working" ? (
                  <button onClick={() => send(`tests/${test.id}/stop`)}>Stop</button>
                ) : test.state === "review" || test.state === "published" ? (
                  <Link className="button" to={`/admin/papers/${test.id}`}>{test.state === "review" ? (test.problems ? "Check" : "Publish") : "Open"}</Link>
                ) : (
                  <button onClick={() => send(`tests/${test.id}/read`)}>{test.state === "waiting" ? "Make questions" : "Continue"}</button>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
