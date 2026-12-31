import { createContext, type ReactNode, useContext } from "react";
import { Progress } from "./components/Progress";
import { useTimeLeft } from "./use-time-left";
import { useData } from "./use-data";

type Job = { key: string; table: "books" | "tests"; id: number; name: string; state: "none" | "working" | "stopped" | "failed" | "done"; progress: string; inLine: number };

const JobContext = createContext<{ job?: Job; left: string }>({ left: "" });
export const useJob = () => useContext(JobContext);

/** Asks the server about the work that is going on, once for the whole admin area, so two bars never show two numbers. */
export function JobProvider({ children }: { children: ReactNode }) {
  const { data: job } = useData<Job>("/api/admin/job", (latest) => (latest.state === "working" ? 2000 : 5000));
  const left = useTimeLeft(job?.state === "working" ? job.progress : "");
  return <JobContext value={{ job, left }}>{children}</JobContext>;
}

/** The bar of one book or test. The page can know about new work a moment before the job does, then it shows its own text. */
export function JobProgress({ table, id, text }: { table: Job["table"]; id: number; text: string }) {
  const { job, left } = useJob();
  const isSame = job?.state === "working" && job.table === table && job.id === id;
  return isSame ? <Progress text={job.progress} left={left} /> : <Progress text={text} />;
}
