import { Link } from "react-router";
import { useData } from "../use-data";
import { Cygnet } from "../../../shared/components/Cygnet";
import { formatTime, type PaperState, stateWords } from "../words";
import "../admin.css";

type Data = {
  published: number;
  questions: number;
  toCheck: number;
  users: number;
  inactive: number;
  messages: number;
  errors: number;
  work: { id: number; title: string; state: PaperState; progress: string; problems: number }[];
  parts: { name: string; questions: number }[];
};

export function Overview() {
  const { data, error } = useData<Data>("/api/admin/overview");
  const { data: activity } = useData<{ logs: { id: string; at: string; action: string; email: string | null }[] }>("/api/admin/logs");
  if (!data) return <p className="error" role="alert">{error}</p>;
  const most = Math.max(1, ...data.parts.map((part) => part.questions));

  return (
    <>
      <title>Overview - LuckySwan admin</title>
      <h1>Overview</h1>
      <dl className="figures">
        <div><dt>Published papers</dt><dd>{data.published}</dd></div>
        <div><dt>Questions</dt><dd>{data.questions}</dd></div>
        <div><dt>To check</dt><dd>{data.toCheck ? <Link className="error" to="/admin/to-check">{data.toCheck}</Link> : 0}</dd></div>
        <div><dt>Active users</dt><dd>{data.users}</dd>{data.inactive > 0 && <dd className="aside"><Link to="/admin/users?status=inactive">{data.inactive} inactive</Link></dd>}</div>
        <div><dt>New messages</dt><dd>{data.messages ? <Link to="/admin/messages">{data.messages}</Link> : 0}</dd></div>
      </dl>
      {data.errors > 0 && (
        <p className="error">
          {data.errors} {data.errors === 1 ? "error" : "errors"} in the last 7 days. <Link className="button small" to="/admin/logs?level=error">See the logs</Link>
        </p>
      )}
      {data.questions === 0 && data.work.length === 0 && (
        <section className="start">
          <Cygnet />
          <div>
            <h2>Add your first paper</h2>
            <ol>
              <li>Choose a certificate and the folder with your book.</li>
              <li>Let the AI make the questions of one test.</li>
              <li>Check the red questions, then publish.</li>
            </ol>
            <Link className="button main" to="/admin/papers">Add a paper</Link>
          </div>
        </section>
      )}
      <div className="columns">
        <div>
          <section>
            <h2>Needs your work</h2>
            {data.work.length === 0 && <p className="soft">Nothing is waiting.</p>}
            <ul className="rows">
              {data.work.map((paper) => (
                <li key={paper.id}>
                  <Link to={paper.state === "review" ? `/admin/papers/${paper.id}` : "/admin/papers"}>{paper.title}</Link>
                  <span className={paper.problems || paper.state === "failed" ? "error" : "soft"}>{stateWords(paper.state, paper.problems)}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Latest activity</h2>
            <ul className="rows">
              {activity?.logs.slice(0, 6).map((log) => (
                <li key={log.id}>
                  <span>{log.action}<span className="soft line">{log.email ?? "No user"}</span></span>
                  <span className="soft">{formatTime(log.at)}</span>
                </li>
              ))}
            </ul>
            <p><Link className="button small" to="/admin/logs">See all logs</Link></p>
          </section>
        </div>
        <section>
          <h2>Questions in each part</h2>
          <ul className="bars">
            {data.parts.map((part) => (
              <li key={part.name}>
                <span>{part.name}</span>
                <span className="bar"><span style={{ width: `${(part.questions / most) * 100}%` }} /></span>
                <span>{part.questions}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
