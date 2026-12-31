import { Link, useSearchParams } from "react-router";
import { Cygnet } from "../../../shared/components/Cygnet";
import { PublishAll } from "../components/PublishAll";
import { QuestionEditor } from "../components/QuestionEditor";
import { Report } from "../components/Report";
import { useData } from "../use-data";
import "../admin.css";

type Red = { id: string; number: number; problems: string[]; title: string; testId: number };

const count = (number: number, word: string) => `${number} ${word}${number === 1 ? "" : "s"}`;

/** Every red question of every paper in one place, and one button that publishes everything once none is left. */
export function ToCheck() {
  const [params, setParams] = useSearchParams();
  const openId = params.get("question");
  const { data, error, load } = useData<{ questions: Red[]; ready: { id: number; title: string }[] }>("/api/admin/to-check", () => (openId ? undefined : 5000));
  if (!data) return <p className="error" role="alert">{error}</p>;

  const { questions, ready } = data;
  const at = questions.findIndex((question) => question.id === openId);
  const open = questions[at];
  const papers = [...new Set(questions.map((question) => question.testId))];

  async function handleSaved() {
    const next = questions[at + 1] ?? questions[at - 1];
    await load();
    setParams(next ? { question: next.id } : {}, { replace: true }); // Back goes to the list, not through every question
  }

  return (
    <>
      <title>To check - LuckySwan admin</title>
      <h1>To check</h1>
      <p className="error" role="alert">{error}</p>
      {open ? (
        <>
          <p className="soft">{open.title}, {count(questions.length, "question")} left</p>
          <QuestionEditor key={open.id} id={Number(open.id)} onSaved={handleSaved} onClose={() => setParams({}, { replace: true })} />
        </>
      ) : (
        <>
          <PublishAll ready={ready} red={questions.length} checkLink={`?question=${questions[0]?.id}`} onDone={load} />
          {ready.length > 0 && <p className="soft">Papers without red questions: {ready.map((paper) => paper.title).join(", ")}.</p>}
          {!questions.length && !ready.length && <div className="start"><Cygnet /><p>Everything is checked and published.</p></div>}
          {papers.map((testId) => {
            const own = questions.filter((question) => question.testId === testId);
            return <Report key={testId} title={<Link to={`/admin/papers/${testId}`}>{own[0].title}</Link>} questions={own} onOpen={({ id }) => setParams({ question: String(id) })} />;
          })}
        </>
      )}
    </>
  );
}
