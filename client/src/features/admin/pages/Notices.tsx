import { type FormEvent, useState } from "react";
import { post } from "../../../shared/api";
import { SearchBox } from "../../../shared/components/SearchBox";
import { useAsk } from "../../../shared/components/use-ask";
import { act, notify } from "../../../shared/notify";
import { useData } from "../use-data";
import { formatTime } from "../words";
import "../admin.css";

type Sent = { id: string; title: string; text: string; isForAll: boolean; createdAt: string; sent: number; read: number; names: string[] };
type Person = { id: string; name: string; email: string; role: string; confirmed: boolean };

const learners = (count: number) => `${count} ${count === 1 ? "learner" : "learners"}`;
const peopleOf = ({ names, sent }: Sent) => names.join(", ") + (sent > names.length ? ` and ${sent - names.length} more` : "");

/** Writes a notice. It shows behind the bell of the learners who get it. */
export function Notices() {
  const { data, error, load } = useData<Sent[]>("/api/admin/notices");
  const [draft, setDraft] = useState({ title: "", text: "" });
  const [isForAll, setForAll] = useState(true);
  const [chosen, setChosen] = useState<Record<string, string>>({}); // id -> name, so a new search keeps them
  const [busy, setBusy] = useState(false);
  const [ask, popup] = useAsk();
  const ids = Object.keys(chosen);
  const isReady = draft.title.trim() && draft.text.trim() && (isForAll || ids.length > 0);

  async function send(event: FormEvent) {
    event.preventDefault();
    if (busy || !isReady) return;
    const to = isForAll ? "every active learner" : learners(ids.length);
    if (!(await ask({ title: `Send to ${to}?`, text: draft.title, action: "Send" }))) return;
    setBusy(true);
    const { status, data: reply } = await post<{ sent?: number; error?: string }>("/api/admin/notices", { ...draft, to: isForAll ? "all" : ids });
    setBusy(false);
    if (status !== 201) return notify(reply?.error ?? "We could not send it. Try again in a moment.", "error");
    notify(`Sent to ${learners(reply!.sent!)}.`);
    setDraft({ title: "", text: "" });
    setChosen({});
    await load();
  }

  async function remove(notice: Sent) {
    if (!(await ask({ title: "Take this notice back?", text: "It goes away for everyone who got it. You cannot get it back.", action: "Take back" }))) return;
    await act(`/api/admin/notices/${notice.id}/remove`, {}, "The notice is taken back.");
    await load();
  }

  return (
    <>
      <title>Notices - LuckySwan admin</title>
      <h1>Notices</h1>
      {popup}
      <section>
        <form className="notice-form" onSubmit={send}>
          <label>Title<input value={draft.title} maxLength={100} required onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
          <label>Message<textarea value={draft.text} rows={4} maxLength={1000} required onChange={(event) => setDraft({ ...draft, text: event.target.value })} /></label>
          <fieldset>
            <legend>Who gets it</legend>
            <label><input type="radio" name="to" checked={isForAll} onChange={() => setForAll(true)} />Every active learner</label>
            <label><input type="radio" name="to" checked={!isForAll} onChange={() => setForAll(false)} />Only the people I choose</label>
          </fieldset>
          {!isForAll && <People chosen={chosen} onChange={setChosen} />}
          <button className="main" disabled={busy || !isReady}>{busy ? "Sending..." : "Send"}</button>
        </form>
      </section>
      <h2 className="sent-title">Sent</h2>
      <p className="error" role="alert">{error}</p>
      {data?.length === 0 && <p className="soft">Nothing sent yet.</p>}
      {data?.map((notice) => (
        <section key={notice.id}>
          <p className="row-line"><strong>{notice.title}</strong><span className="soft">{formatTime(notice.createdAt)}</span></p>
          <p className="message-text">{notice.text}</p>
          <div className="row-line">
            <span className="soft">To {notice.isForAll ? "everyone" : peopleOf(notice)}. {notice.read} of {notice.sent} read it.</span>
            <button onClick={() => remove(notice)}>Take back</button>
          </div>
        </section>
      ))}
    </>
  );
}

function People({ chosen, onChange }: { chosen: Record<string, string>; onChange: (next: Record<string, string>) => void }) {
  const [search, setSearch] = useState("");
  const { data, error } = useData<Person[]>(`/api/admin/users?${new URLSearchParams({ search, status: "active" })}`);
  const people = data?.filter((person) => person.role === "user" && person.confirmed);

  function toggle({ id, name }: Person) {
    const { [id]: old, ...rest } = chosen;
    onChange(old === undefined ? { ...chosen, [id]: name } : rest);
  }

  return (
    // Enter in the search must not send the notice.
    <div className="people" onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}>
      <SearchBox label="Find a name or email" onSearch={setSearch} />
      <p className="error" role="alert">{error}</p>
      {people?.length === 0 && <p className="soft">No active learner matches.</p>}
      <ul>
        {people?.map((person) => (
          <li key={person.id}>
            <label>
              <input type="checkbox" checked={person.id in chosen} onChange={() => toggle(person)} />
              <span>{person.name}<span className="soft line">{person.email}</span></span>
            </label>
          </li>
        ))}
      </ul>
      <p className="soft" aria-live="polite">{Object.keys(chosen).length ? `Chosen: ${Object.values(chosen).join(", ")}` : "Nobody chosen yet."}</p>
    </div>
  );
}
