import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useJob } from "../job";
import { Progress } from "./Progress";
import "../admin.css";

/** Shows the work that is going on every admin page, and says when it is ready. */
export function JobNote() {
  const { job, left } = useJob();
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
          <Progress text={job!.progress} left={left} />
          {job!.inLine > 0 && (
            <Link to="/admin/papers#line">{job!.inLine} more {job!.inLine === 1 ? "test" : "tests"} in line</Link>
          )}
          <p className="soft">The bar can stand still for a while. You can open other pages.</p>
        </div>
      )}
      <div role="status">
        {news && (
          <div className="job-note">
            <strong>{news.name}</strong>
            {news.state === "failed" ? (
              <p className="error">It stopped. {news.progress}{news.inLine > 0 && ` ${news.inLine} more in line will wait.`}</p>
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
