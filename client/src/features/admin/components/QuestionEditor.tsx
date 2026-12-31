import { type FormEvent, type RefObject, useEffect, useState } from "react";
import { post } from "../../../shared/api";
import { act, notify } from "../../../shared/notify";
import { useData } from "../use-data";
import { MarkedText } from "./MarkedText";
import { type Box, PictureFrame } from "./PictureFrame";
import { Problem } from "./Problem";
import { Suggestion } from "./Suggestion";
import { useAsk } from "../../../shared/components/use-ask";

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
  hasAudio: boolean;
  pictureBox: Box | null;
  pictureScan: number | null;
};

const listening = ["Part 1", "Part 2", "Part 3", "Part 4"];

// The numbers above are long, so go straight to the question.
const showEditor = (editor: HTMLElement | null) => editor?.scrollIntoView();

type Props = {
  id: number;
  onSaved: () => void;
  onClose: () => void;
  mayLeave?: RefObject<(() => Promise<boolean>) | undefined>; // the page calls it before it opens another question
};

/** The scanned page next to the question, so the admin can compare and fix it. */
export function QuestionEditor({ id, onSaved, onClose, mayLeave }: Props) {
  const { data, error } = useData<Question>(`/api/admin/questions/${id}`);
  const [draft, setDraft] = useState<Question>();
  const [problem, setProblem] = useState("");
  const [saving, setSaving] = useState(false);
  const [framing, setFraming] = useState(false);
  const [cuts, setCuts] = useState(0); // a new address after every cut, so the browser loads the new picture
  const [ask, popup] = useAsk();
  useEffect(() => setDraft(data), [data]);
  useEffect(() => {
    if (!mayLeave) return;
    mayLeave.current = canLeave;
    return () => { mayLeave.current = undefined; };
  });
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
    if (status === 204) {
      notify(`Question ${draft.number} is saved.`);
      onSaved();
    } else setProblem(reply?.error ?? "We could not save. Try again in a moment.");
  }

  async function removePicture() {
    if (!draft || !(await ask({ title: "Remove this picture?", text: "Every question of this set loses it.", action: "Remove" }))) return;
    if (await act(`/api/admin/questions/${id}/picture`, { box: null }, "The picture is removed.")) setDraft({ ...draft, pictureBox: null, pictureScan: null });
  }

  /** True when nothing is lost, or when the admin agrees to lose it. */
  async function canLeave() {
    const written = ({ prompt, passage, correct, explanation, choices }: Question) => JSON.stringify([prompt, passage, correct, explanation, choices]);
    const isChanged = draft && data && written(draft) !== written(data);
    return !isChanged || ask({ title: "Leave without saving?", text: "You lose your changes to this question.", action: "Leave" });
  }

  const isListening = listening.includes(draft.part);
  const isKeyUnsure = draft.problems.some((text) => /answer key/.test(text));
  const differenceIn = (field: string) => draft.problems.find((text) => text.split(': "')[0].includes(field));
  return (
    <div className="editor" ref={showEditor}>
      {popup}
      <div className="scans" tabIndex={0} role="region" aria-label="Scanned pages">
        {framing ? (
          <PictureFrame id={id} scans={draft.scans} start={draft.pictureBox ? { scan: draft.pictureScan ?? 0, box: draft.pictureBox } : undefined} onClose={() => setFraming(false)}
            onSaved={({ scan, box }) => {
              setDraft({ ...draft, pictureBox: box, pictureScan: scan });
              setCuts(cuts + 1);
              setFraming(false);
            }} />
        ) : Array.from({ length: draft.scans }, (_, index) => (
          <a key={index} href={`/api/admin/questions/${id}/scans/${index}`} target="_blank" title="Open in full size">
            <img src={`/api/admin/questions/${id}/scans/${index}`} alt={`Scanned page ${index + 1} for question ${draft.number}`} />
          </a>
        ))}
        {draft.scans === 0 && <p className="soft">There is no scanned page for this question.</p>}
      </div>
      <form onSubmit={handleSubmit}>
        <div className="save-bar">
          <h2>Question {draft.number}, {draft.part}</h2>
          <div className="actions">
            <button type="button" onClick={async () => { if (await canLeave()) onClose(); }}>Close</button>
            <button className="main" disabled={saving} data-tip={draft.problems.length ? "Saves your changes and marks this question as right." : "Saves your changes."}>Save</button>
          </div>
          <p className="error" role="alert">{problem}</p>
        </div>
        {draft.problems.length > 0 && (
          <div className="problems">
            {draft.problems.map((text) => <Problem key={text} text={text} />)}
            {isKeyUnsure && <Suggestion id={id} />}
          </div>
        )}
        {isListening && (draft.hasAudio
          ? <audio controls preload="none" src={`/api/admin/questions/${id}/audio`} aria-label={`Audio for question ${draft.number}`} />
          : <p className="soft">There is no audio for this question.</p>)}
        {isListening && draft.part !== "Part 2" && draft.scans > 0 && (
          <div className="picture">
            {draft.pictureBox && <img src={`/api/admin/questions/${id}/picture?cut=${cuts}`} alt={`Picture for question ${draft.number}`} />}
            <div className="row-line">
              <button type="button" onClick={() => setFraming(true)}>{draft.pictureBox ? "Change the picture" : "Add a picture"}</button>
              {draft.pictureBox && <button type="button" onClick={removePicture}>Remove the picture</button>}
            </div>
          </div>
        )}
        {!["Part 1", "Part 2", "Part 5"].includes(draft.part) && (
          <label>
            {isListening ? "What the speakers say" : "Text for this question"}
            <MarkedText rows={12} value={draft.passage ?? ""} problem={differenceIn("the text")} onChange={(event) => setDraft({ ...draft, passage: event.target.value })} />
          </label>
        )}
        {draft.part !== "Part 6" && draft.part !== "Part 1" && (
          <label>
            Question
            <MarkedText rows={3} value={draft.prompt} problem={differenceIn("the question")} onChange={(event) => setDraft({ ...draft, prompt: event.target.value })} />
          </label>
        )}
        <fieldset>
          <legend>Answers. Choose the correct one.</legend>
          {draft.choices.map(({ label, content }, index) => (
            <div key={label} className="choice">
              <input type="radio" name="correct" id={`correct-${label}`} checked={draft.correct === label} onChange={() => setDraft({ ...draft, correct: label })} />
              <label htmlFor={`correct-${label}`} aria-label={`${label} is correct`}>{label}</label>
              <MarkedText rows={1} value={content} problem={differenceIn(`answer ${label}`)} aria-label={`Answer ${label}`}
                onChange={(event) => setDraft({ ...draft, choices: draft.choices.map((choice, at) => (at === index ? { label, content: event.target.value } : choice)) })} />
            </div>
          ))}
        </fieldset>
        {draft.hasKey && (
          <details className="key" open={isKeyUnsure || undefined}>
            <summary>See the answer key in the book</summary>
            <AnswerKey src={`/api/admin/questions/${id}/key`} box={draft.keyBox ?? [0, 0, 1000, 1000]} />
          </details>
        )}
        <label>
          Explanation for learners, in Vietnamese
          <textarea rows={9} value={draft.explanation} onChange={(event) => setDraft({ ...draft, explanation: event.target.value })} />
        </label>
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
