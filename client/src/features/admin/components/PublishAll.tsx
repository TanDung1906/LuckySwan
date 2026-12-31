import { useState } from "react";
import { Link } from "react-router";
import { post } from "../../../shared/api";
import { useAsk } from "../../../shared/components/use-ask";

type Props = { ready: { id: number; title: string }[]; red: number; checkLink?: string; onDone: () => Promise<void> };

/** Publishes all these papers with one click. It can only be used when no red question is left. */
export function PublishAll({ ready, red, checkLink = "/admin/to-check", onDone }: Props) {
  const [problem, setProblem] = useState("");
  const [ask, popup] = useAsk();
  if (!ready.length && !red) return null;

  async function publish() {
    const isYes = await ask({
      title: ready.length === 1 ? "Publish this paper?" : `Publish these ${ready.length} papers?`,
      text: `Learners can use ${ready.length === 1 ? "it" : "them"} after this.`,
      list: ready.map((paper) => paper.title),
      action: "Publish",
    });
    if (!isYes) return;
    const { status } = await post("/api/admin/publish-ready", { ids: ready.map((paper) => paper.id) });
    setProblem(status === 204 ? "" : "We could not publish. Try again in a moment.");
    await onDone();
  }
  return (
    <div className="make-all">
      <button className="main" disabled={red > 0} onClick={publish}>{red || ready.length === 1 ? "Publish" : `Publish all ${ready.length} papers`}</button>
      {red > 0 && <Link className="button main" to={checkLink}>Check {red} red {red === 1 ? "question" : "questions"} first</Link>}
      {red === 0 && <span className="success">No red questions. Ready to publish.</span>}
      <span className="error" role="alert">{problem}</span>
      {popup}
    </div>
  );
}
