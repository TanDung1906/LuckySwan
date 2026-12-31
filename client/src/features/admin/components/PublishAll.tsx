import { Link } from "react-router";
import { act } from "../../../shared/notify";
import { useAsk } from "../../../shared/components/use-ask";

type Props = { ready: { id: number; title: string }[]; red: number; checkLink?: string; onDone: () => Promise<void> };

/** Publishes all these papers with one click. It can only be used when no red question is left. */
export function PublishAll({ ready, red, checkLink = "/admin/to-check", onDone }: Props) {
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
    await act("/api/admin/publish-ready", { ids: ready.map((paper) => paper.id) }, ready.length === 1 ? `${ready[0].title} is published.` : `${ready.length} papers are published.`);
    await onDone();
  }
  return (
    <div className="make-all">
      <button className="main" disabled={red > 0} onClick={publish}>{red || ready.length === 1 ? "Publish" : `Publish all ${ready.length} papers`}</button>
      {red > 0 && <Link className="button main" to={checkLink}>Check {red} red {red === 1 ? "question" : "questions"} first</Link>}
      {red === 0 && <span className="success">No red questions. Ready to publish.</span>}
      {popup}
    </div>
  );
}
