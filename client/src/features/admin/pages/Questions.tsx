import { useState } from "react";
import { Link } from "react-router";
import { SearchBox } from "../../../shared/components/SearchBox";
import { useData } from "../use-data";
import "../admin.css";

type Row = { id: number; prompt: string | null; part: string; number: number; title: string; toCheck: boolean; testId: number; correct: string | null };

export function Questions() {
  const [filter, setFilter] = useState({ search: "", part: "", page: 0 });
  const { data, error } = useData<{ questions: Row[]; more: boolean }>(
    `/api/admin/questions?${new URLSearchParams({ search: filter.search, part: filter.part, page: String(filter.page) })}`,
  );

  return (
    <>
      <title>Questions - LuckySwan admin</title>
      <h1>Questions</h1>
      <div className="filters">
        <SearchBox label="Find words in a question" onSearch={(search) => setFilter({ ...filter, search, page: 0 })} />
        <label>
          Part
          <select value={filter.part} onChange={(event) => setFilter({ ...filter, part: event.target.value, page: 0 })}>
            <option value="">All parts</option>
            {["Part 1", "Part 2", "Part 3", "Part 4", "Part 5", "Part 6", "Part 7"].map((part) => <option key={part}>{part}</option>)}
          </select>
        </label>
      </div>
      <p className="error" role="alert">{error}</p>
      {data?.questions.length === 0 && <p className="soft">No question matches.</p>}
      {data && data.questions.length > 0 && (
        <div className="table">
          <table>
            <thead><tr><th>Number</th><th>Question</th><th>Correct answer</th><th>Paper</th></tr></thead>
            <tbody>
              {data.questions.map((row) => (
                <tr key={row.id}>
                  <td><Link to={`/admin/papers/${row.testId}?question=${row.number}`}>{row.number}</Link>{row.toCheck && <span className="error"> to check</span>}</td>
                  <td>{row.prompt ?? <span className="soft">A blank in the text</span>}</td>
                  <td>{row.correct ?? <span className="error">None</span>}</td>
                  <td className="time">{row.title}<span className="soft line">{row.part}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="row-line">
        {filter.page > 0 && <button onClick={() => setFilter({ ...filter, page: filter.page - 1 })}>Previous</button>}
        {data?.more && <button onClick={() => setFilter({ ...filter, page: filter.page + 1 })}>Next</button>}
      </div>
    </>
  );
}
