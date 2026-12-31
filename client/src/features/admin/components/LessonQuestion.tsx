import { type FormEvent, useState } from "react";
import { post } from "../../../shared/api";
import { useAsk } from "../../../shared/components/use-ask";
import { act, notify } from "../../../shared/notify";

export type Question = {
  id: string;
  source: string;
  kind: "choice" | "fill" | "write";
  prompt: string;
  accepted: string[];
  explanation: string;
  isHidden: boolean;
  choices: { label: string; content: string }[];
  correct: string | null;
  passage: string | null;
  hasAudio: boolean;
  hasPicture: boolean;
  sharedBy: number;
};
type Props = { question: Question; onChanged: () => void };

/** One question with its answer. Edit turns it into a form in the same place. */
export function LessonQuestion({ question, onChanged }: Props) {
  const [isEditing, setEditing] = useState(false);
  const [ask, popup] = useAsk();
  const { id, isHidden } = question;

  async function toggle() {
    if (!isHidden && !(await ask({ title: "Hide this question?", text: "Learners do not get it any more. You can show it again later.", action: "Hide" }))) return;
    const path = `/api/admin/lesson-questions/${id}/${isHidden ? "show" : "hide"}`;
    if (await act(path, {}, isHidden ? "Learners get this question again." : "The question is hidden.")) onChanged();
  }

  return (
    <li className={isHidden ? "is-hidden" : undefined}>
      {popup}
      <div className="row-line">
        <span className="soft">{question.source}{isHidden && <strong> Hidden</strong>}</span>
        {!isEditing && (
          <div className="actions">
            <button type="button" onClick={() => setEditing(true)}>Edit</button>
            <button type="button" onClick={toggle}>{isHidden ? "Show" : "Hide"}</button>
          </div>
        )}
      </div>
      {question.hasAudio && <audio controls preload="none" src={`/api/admin/questions/${id}/audio`} aria-label={`Audio for ${question.source}`} />}
      {question.hasPicture && <img src={`/api/admin/questions/${id}/picture`} alt={`Picture for ${question.source}`} loading="lazy" />}
      {isEditing ? <Editor question={question} onClose={() => setEditing(false)} onChanged={onChanged} /> : <Shown question={question} />}
    </li>
  );
}

function Shown({ question }: { question: Question }) {
  return (
    <>
      {question.passage !== null && <details><summary>{question.hasAudio ? "What the speakers say" : "Text for this question"}</summary><p className="text">{question.passage}</p></details>}
      {question.prompt && <p className="prompt">{question.prompt}</p>}
      {question.kind === "choice" ? (
        <ol className="choices">
          {question.choices.map(({ label, content }) => (
            <li key={label} className={label === question.correct ? "right" : undefined}><b>{label}</b> {content}{label === question.correct && <span className="soft"> correct</span>}</li>
          ))}
        </ol>
      ) : <p className="right">{question.accepted.join(" / ")}</p>}
      <p className="soft">{question.explanation}</p>
    </>
  );
}

function Editor({ question, onClose, onChanged }: Props & { onClose: () => void }) {
  const [draft, setDraft] = useState(question);
  const [answers, setAnswers] = useState(question.accepted.join("\n"));
  const [problem, setProblem] = useState("");
  const [saving, setSaving] = useState(false);
  const [ask, popup] = useAsk();
  const isChanged = draft !== question || answers !== question.accepted.join("\n");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    const { status, data } = await post<{ error: string }>(`/api/admin/lesson-questions/${question.id}`, {
      prompt: draft.prompt,
      passage: draft.passage,
      choices: draft.choices.map(({ content }) => content),
      correct: draft.correct,
      accepted: answers.split("\n").filter((line) => line.trim()),
      explanation: draft.explanation,
    });
    setSaving(false);
    if (status !== 204) return setProblem(data?.error ?? "We could not save. Try again in a moment.");
    notify("The question is saved.");
    onChanged();
    onClose();
  }

  async function close() {
    if (!isChanged || (await ask({ title: "Close without saving?", text: "You lose your changes to this question.", action: "Close" }))) onClose();
  }

  return (
    <form onSubmit={handleSubmit}>
      {popup}
      {draft.passage !== null && (
        <label>
          {question.hasAudio ? "What the speakers say" : "Text for this question"}{question.sharedBy > 1 && `, shared by ${question.sharedBy} questions`}
          <textarea rows={10} value={draft.passage} onChange={(event) => setDraft({ ...draft, passage: event.target.value })} />
        </label>
      )}
      <label>
        Question
        <textarea rows={3} value={draft.prompt} onChange={(event) => setDraft({ ...draft, prompt: event.target.value })} />
      </label>
      {question.kind === "choice" ? (
        <fieldset>
          <legend>Answers. Choose the correct one.</legend>
          {draft.choices.map(({ label, content }, index) => (
            <div key={label} className="choice">
              <input type="radio" name={`correct-${question.id}`} id={`correct-${question.id}-${label}`} checked={draft.correct === label} onChange={() => setDraft({ ...draft, correct: label })} />
              <label htmlFor={`correct-${question.id}-${label}`} aria-label={`${label} is correct`}>{label}</label>
              <textarea rows={1} value={content} aria-label={`Answer ${label}`}
                onChange={(event) => setDraft({ ...draft, choices: draft.choices.map((choice, at) => (at === index ? { label, content: event.target.value } : choice)) })} />
            </div>
          ))}
        </fieldset>
      ) : (
        <label>
          Correct answers, one on each line. Learners see the first.
          <textarea rows={3} value={answers} onChange={(event) => setAnswers(event.target.value)} />
        </label>
      )}
      <label>
        Explanation for learners, in Vietnamese
        <textarea rows={3} value={draft.explanation} onChange={(event) => setDraft({ ...draft, explanation: event.target.value })} />
      </label>
      <p className="error" role="alert">{problem}</p>
      <div className="actions">
        <button className="main" disabled={saving}>Save</button>
        <button type="button" onClick={close}>Close</button>
      </div>
    </form>
  );
}
