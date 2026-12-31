import { useState } from "react";
import { Link } from "react-router";
import { levels, stages } from "../../../shared/stages";
import { SearchBox } from "../../../shared/components/SearchBox";
import { useData } from "../use-data";
import "../admin.css";

type Row = { id: number; level: number; stage: number; group: string; title: string; choice: number; fill: number; write: number; total: number; hidden: number };

const FEW = 15;

/** Every lesson and how many questions it has. */
export function Lessons() {
  const [filter, setFilter] = useState({ search: "", level: "", show: "" });
  const { data, error } = useData<{ lessons: Row[] }>("/api/admin/lessons");
  const lessons = data?.lessons.filter(
    (row) =>
      row.title.toLowerCase().includes(filter.search.toLowerCase()) &&
      (!filter.level || row.level === Number(filter.level)) &&
      (filter.show !== "few" || row.total < FEW) &&
      (filter.show !== "hidden" || row.hidden > 0),
  );
  const total = lessons?.reduce((sum, row) => sum + row.total, 0) ?? 0;

  return (
    <>
      <title>Lessons - LuckySwan admin</title>
      <h1>Lessons</h1>
      <div className="filters">
        <SearchBox label="Find a lesson" onSearch={(search) => setFilter({ ...filter, search })} />
        <label>
          Level
          <select value={filter.level} onChange={(event) => setFilter({ ...filter, level: event.target.value })}>
            <option value="">All levels</option>
            {levels.map(({ name }, index) => <option key={name} value={index + 1}>{name}</option>)}
          </select>
        </label>
        <label>
          Show
          <select value={filter.show} onChange={(event) => setFilter({ ...filter, show: event.target.value })}>
            <option value="">All lessons</option>
            <option value="few">Under {FEW} questions</option>
            <option value="hidden">With hidden questions</option>
          </select>
        </label>
      </div>
      <p className="error" role="alert">{error}</p>
      {lessons && <p className="soft">{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}, {total.toLocaleString("en")} questions</p>}
      {lessons && lessons.length > 0 && (
        <div className="table counts">
          <table>
            <thead><tr><th>Lesson</th><th>Level</th><th>Stage</th><th>Choose</th><th>Fill in</th><th>Write</th><th>Total</th><th>Hidden</th></tr></thead>
            <tbody>
              {lessons.map((row) => (
                <tr key={row.id}>
                  <td><Link to={`/admin/lessons/${row.id}`}>{row.title}</Link></td>
                  <td>{levels[row.level - 1]?.name}</td>
                  <td>{stages[row.stage]?.name}, {row.group}</td>
                  <td>{row.choice}</td>
                  <td>{row.fill}</td>
                  <td>{row.write}</td>
                  <td>{row.total < FEW ? <strong className="error">{row.total}</strong> : <strong>{row.total}</strong>}</td>
                  <td>{row.hidden || ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
