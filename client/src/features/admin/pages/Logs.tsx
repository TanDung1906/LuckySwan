import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { SearchBox } from "../../../shared/components/SearchBox";
import { useData } from "../use-data";
import { formatTime } from "../words";
import "../admin.css";

type Row = { id: string; at: string; level: "info" | "warning" | "error"; action: string; detail: string; email: string | null };
type Page = { logs: Row[]; more: boolean };

export function Logs() {
  const [params, setParams] = useSearchParams();
  const level = params.get("level") ?? "";
  const [search, setSearch] = useState("");
  const path = `/api/admin/logs?${new URLSearchParams({ search, level })}`;
  const { data, error, load } = useData<Page>(path);
  const [older, setOlder] = useState<Page>();
  useEffect(() => setOlder(undefined), [data]); // a new filter starts from the top

  const logs = [...(data?.logs ?? []), ...(older?.logs ?? [])];
  async function showOlder() {
    const response = await fetch(`${path}&before=${logs.at(-1)!.id}`).catch(() => undefined);
    if (!response?.ok) return;
    const page: Page = await response.json();
    setOlder({ logs: [...(older?.logs ?? []), ...page.logs], more: page.more });
  }

  return (
    <>
      <title>Logs - LuckySwan admin</title>
      <div className="row-line"><h1>Logs</h1><button onClick={load}>Refresh</button></div>
      <p className="soft">Logs are kept for 90 days.</p>
      <div className="filters">
        <SearchBox label="Find an action or email" onSearch={setSearch} />
        <label>
          Show
          <select value={level} onChange={(event) => setParams(event.target.value ? { level: event.target.value } : {})}>
            <option value="">Everything</option>
            <option value="info">Normal</option>
            <option value="warning">Warnings</option>
            <option value="error">Errors</option>
          </select>
        </label>
      </div>
      <p className="error" role="alert">{error}</p>
      {data && logs.length === 0 && <p className="soft">No log matches.</p>}
      {logs.length > 0 && (
        <div className="table">
          <table>
            <thead><tr><th>Time</th><th>What happened</th><th>Who</th></tr></thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="time">{formatTime(log.at)}</td>
                  <td>
                    <span className={log.level === "error" ? "error" : undefined}>{log.level !== "info" && <strong>{log.level === "error" ? "Error: " : "Warning: "}</strong>}{log.action}</span>
                    {log.detail && <span className="soft line">{log.detail}</span>}
                  </td>
                  <td>{log.email ?? <span className="soft">No user</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {(older ?? data)?.more && <button onClick={showOlder}>Show older</button>}
    </>
  );
}
