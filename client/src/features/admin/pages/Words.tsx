import { useState } from "react";
import { SearchBox } from "../../../shared/components/SearchBox";
import { useAsk } from "../../../shared/components/use-ask";
import { act } from "../../../shared/notify";
import { useData } from "../use-data";
import "../admin.css";

type Word = { id: number; topic: string; word: string; kind: string; meaning: string; example: string; isHidden: boolean };

const PAGE = 50;

/** Every word, to hide it from learners or show it again. */
export function Words() {
  const [filter, setFilter] = useState({ search: "", topic: "", show: "" });
  const [count, setCount] = useState(PAGE);
  const { data, error, load } = useData<Word[]>("/api/admin/words");
  const [ask, popup] = useAsk();
  const change = (next: Partial<typeof filter>) => {
    setFilter({ ...filter, ...next });
    setCount(PAGE);
  };
  const search = filter.search.toLowerCase();
  const words = data?.filter(
    (one) =>
      `${one.word} ${one.meaning}`.toLowerCase().includes(search) &&
      (!filter.topic || one.topic === filter.topic) &&
      (!filter.show || one.isHidden === (filter.show === "hidden")),
  );

  async function toggle({ id, word, isHidden }: Word) {
    const question = isHidden
      ? { title: `Show “${word}”?`, text: "Learners see it in its topic. Hidden words are not in the open word lists, so show one only when you may use it.", action: "Show" }
      : { title: `Hide “${word}”?`, text: "Learners no longer see it. What they learned stays, and comes back when you show the word again.", action: "Hide" };
    if (!(await ask(question))) return;
    await act(`/api/admin/words/${id}/${isHidden ? "show" : "hide"}`, {}, isHidden ? `Learners see “${word}” now.` : `“${word}” is hidden.`);
    await load();
  }

  return (
    <>
      <title>Words - LuckySwan admin</title>
      <h1>Words</h1>
      {popup}
      <div className="filters">
        <SearchBox label="Find a word or meaning" onSearch={(text) => change({ search: text })} />
        <label>
          Topic
          <select value={filter.topic} onChange={(event) => change({ topic: event.target.value })}>
            <option value="">All topics</option>
            {[...new Set(data?.map(({ topic }) => topic))].map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </label>
        <label>
          Show
          <select value={filter.show} onChange={(event) => change({ show: event.target.value })}>
            <option value="">All words</option>
            <option value="shown">Learners see it</option>
            <option value="hidden">Hidden</option>
          </select>
        </label>
      </div>
      <p className="error" role="alert">{error}</p>
      {words && <p className="soft">{words.length} {words.length === 1 ? "word" : "words"}, {words.filter((one) => one.isHidden).length} hidden</p>}
      {words && words.length > 0 && (
        <div className="table">
          <table>
            <thead><tr><th>Word</th><th>Meaning</th><th>Topic</th><th><span className="hidden">Actions</span></th></tr></thead>
            <tbody>
              {words.slice(0, count).map((one) => (
                <tr key={one.id}>
                  <td><strong>{one.word}</strong> <span className="soft">{one.kind}</span><span className="soft line">{one.example}</span></td>
                  <td lang="vi">{one.meaning}</td>
                  <td>{one.topic}{one.isHidden && <span className="soft line">Hidden</span>}</td>
                  <td><button onClick={() => toggle(one)}>{one.isHidden ? "Show" : "Hide"}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {words && words.length > count && <button onClick={() => setCount(count + PAGE)}>Show more</button>}
    </>
  );
}
