import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useData } from "../use-data";
import { Progress } from "./Progress";
import "../admin.css";

type Job = { key: string; table: "books" | "tests"; id: number; name: string; state: "none" | "working" | "stopped" | "failed" | "done"; progress: string };

/** Shows the work that is going on every admin page, and says when it is ready. */
export function JobNote() {
  const { data: job } = useData<Job>("/api/admin/job", (latest) => (latest.state === "working" ? 2000 : 5000));
  const [followed, setFollowed] = useState<string>(); // only news about work this page has shown
  const working = job?.state === "working" ? job.key : undefined;
  useEffect(() => {
    if (working) setFollowed(working);
  }, [working]);

  const news = followed && job?.key === followed && (job.state === "done" || job.state === "failed") ? job : undefined;
  return (
    <>
      {working && (
        <div className="job-note">
          <strong>{job!.name}</strong>
          <Progress text={job!.progress} />
          <p className="soft">The bar can stand still for a while. You can open other pages.</p>
        </div>
      )}
      <div role="status">
        {news && (
          <div className="job-note">
            <strong>{news.name}</strong>
            {news.state === "failed" ? (
              <p className="error">It stopped. {news.progress}</p>
            ) : (
              <p className="success">{news.table === "books" ? "The tests are ready. Next, make the questions." : "The questions are ready. Next, check them."}</p>
            )}
            <div className="actions">
              <Link className="button" to={news.state === "done" && news.table === "tests" ? `/admin/papers/${news.id}` : "/admin/papers"} onClick={() => setFollowed(undefined)}>
                {news.state === "done" && news.table === "tests" ? "Check" : "Open"}
              </Link>
              <button type="button" onClick={() => setFollowed(undefined)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
