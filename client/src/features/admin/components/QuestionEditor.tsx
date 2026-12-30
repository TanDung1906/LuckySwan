import { type FormEvent, useEffect, useState } from "react";
import { post } from "../../../shared/api";
import { useData } from "../use-data";

type Question = {
  id: number;
  number: number;
  part: string;
  prompt: string;
  passage: string | null;
  problems: string[];
  scans: number;
  hasKey: boolean;
  keyBox: number[] | null;
  choices: { label: string; content: string }[];
  correct: string | null;
  explanation: string;
};

// The numbers above are long, so go straight to the question.
const showEditor = (editor: HTMLElement | null) => editor?.scrollIntoView();

/** The scanned page next to the question, so the admin can compare and fix it. */
export function QuestionEditor({ id, onSaved, onClose }: { id: number; onSaved: () => void; onClose: () => void }) {
  const { data, error } = useData<Question>(`/api/admin/questions/${id}`);
  const [draft, setDraft] = useState<Question>();
  const [problem, setProblem] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => setDraft(data), [data]);
  if (!draft) return <p className="error" role="alert">{error}</p>;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (saving || !draft) return;
    setSaving(true);
    const { status, data: reply } = await post<{ error: string }>(`/api/admin/questions/${id}`, {
      prompt: draft.prompt,
      passage: draft.passage ?? "",
      correct: draft.correct,
      explanation: draft.explanation,
      choices: draft.choices.map((choice) => choice.content),
    });
    setSaving(false);
    if (status === 204) onSaved();
    else setProblem(reply?.error ?? "We could not save. Try again in a moment.");
  }

  return (
    <div className="editor" ref={showEditor}>
      <div className="scans" tabIndex={0} role="region" aria-label="Scanned pages">
        {Array.from({ length: draft.scans }, (_, index) => (
          <a key={index} href={`/api/admin/questions/${id}/scans/${index}`} target="_blank" title="Open in full size">
            <img src={`/api/admin/questions/${id}/scans/${index}`} alt={`Scanned page ${index + 1} for question ${draft.number}`} />
          </a>
        ))}
        {draft.scans === 0 && <p className="soft">There is no scanned page for this question.</p>}
      </div>
      <form onSubmit={handleSubmit}>
        <h2>Question {draft.number}, {draft.part}</h2>
        {draft.problems.map((text) => <p key={text} className="error problem">{text}</p>)}
        {draft.part !== "Part 5" && (
          <label>
            Text for this question
            <textarea rows={12} value={draft.passage ?? ""} onChange={(event) => setDraft({ ...draft, passage: event.target.value })} />
          </label>
        )}
        {draft.part !== "Part 6" && (
          <label>
            Question
            <textarea rows={3} value={draft.prompt} onChange={(event) => setDraft({ ...draft, prompt: event.target.value })} />
          </label>
        )}
        <fieldset>
          <legend>Answers. Choose the correct one.</legend>
          {draft.choices.map(({ label, content }, index) => (
            <div key={label} className="choice">
              <input type="radio" name="correct" id={`correct-${label}`} checked={draft.correct === label} onChange={() => setDraft({ ...draft, correct: label })} />
              <label htmlFor={`correct-${label}`} aria-label={`${label} is correct`}>{label}</label>
              <textarea rows={1} value={content} aria-label={`Answer ${label}`}
                onChange={(event) => setDraft({ ...draft, choices: draft.choices.map((choice, at) => (at === index ? { label, content: event.target.value } : choice)) })} />
            </div>
          ))}
        </fieldset>
        {draft.hasKey && (
          <details className="key" open={draft.problems.some((text) => /answer key/.test(text)) || undefined}>
            <summary>See the answer key in the book</summary>
            <AnswerKey src={`/api/admin/questions/${id}/key`} box={draft.keyBox ?? [0, 0, 1000, 1000]} />
          </details>
        )}
        <label>
          Explanation for learners, in Vietnamese
          <textarea rows={9} value={draft.explanation} onChange={(event) => setDraft({ ...draft, explanation: event.target.value })} />
        </label>
        <p className="error" role="alert">{problem}</p>
        <div className="row-line">
          <button className="main" disabled={saving}>{draft.problems.length ? "Save and mark as right" : "Save"}</button>
          <button type="button" onClick={onClose}>Close</button>
        </div>
      </form>
    </div>
  );
}

/** Cuts one table out of the scanned page. The box is top, left, bottom, right, from 0 to 1000. */
function AnswerKey({ src, box: [top, left, bottom, right] }: { src: string; box: number[] }) {
  const [shape, setShape] = useState(0); // height of the whole page for a width of 1
  const width = right - left;
  return (
    <a href={src} target="_blank" title="Open the whole page" style={{ aspectRatio: shape ? `${width} / ${(bottom - top) * shape}` : undefined }}>
      <img src={src} alt="Answer key of this test" onLoad={({ currentTarget: image }) => setShape(image.naturalHeight / image.naturalWidth)}
        style={{ width: `${(1000 / width) * 100}%`, transform: `translate(${-left / 10}%, ${-top / 10}%)` }} />
    </a>
  );
}
