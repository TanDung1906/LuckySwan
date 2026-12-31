import { useState } from "react";
import { post } from "../../../shared/api";
import { SearchBox } from "../components/SearchBox";
import { type Question, useAsk } from "../../../shared/components/use-ask";
import { useData } from "../use-data";
import { formatTime } from "../words";
import "../admin.css";

type Row = {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  createdAt: string;
  lastSeen: string | null;
  confirmed: boolean;
  blocked: boolean;
  certificate: string | null;
  devices: number;
  me: boolean;
};
type Change = "make-admin" | "remove-admin" | "block" | "unblock" | "sign-out";

const questions: Partial<Record<Change, (name: string) => Question>> = {
  "make-admin": (name) => ({ title: `Make ${name} an admin?`, text: "They can change papers and block users, but no longer see the learning pages.", action: "Make admin" }),
  block: (name) => ({ title: `Block ${name}?`, text: "They are signed out and cannot sign in.", action: "Block" }),
};

export function Users() {
  const [search, setSearch] = useState("");
  const { data, error, load } = useData<Row[]>(`/api/admin/users?${new URLSearchParams({ search })}`);
  const [problem, setProblem] = useState("");
  const [ask, popup] = useAsk();

  async function change(user: Row, action: Change) {
    const question = questions[action]?.(user.name);
    if (question && !(await ask(question))) return;
    const { status, data: reply } = await post<{ error: string }>(`/api/admin/users/${user.id}/${action}`, {});
    setProblem(status === 204 ? "" : (reply?.error ?? "We could not do that. Try again in a moment."));
    await load();
  }

  return (
    <>
      <title>Users - LuckySwan admin</title>
      <h1>Users</h1>
      {popup}
      <div className="filters"><SearchBox label="Find a name or email" onSearch={setSearch} /></div>
      <p className="error" role="alert">{problem || error}</p>
      {data?.length === 0 && <p className="soft">No user matches.</p>}
      {data && data.length > 0 && (
        <div className="table">
          <table>
            <thead><tr><th>User</th><th>Role</th><th>Last activity</th><th>Joined</th><th><span className="hidden">Actions</span></th></tr></thead>
            <tbody>
              {data.map((user) => (
                <tr key={user.id}>
                  <td>
                    <strong>{user.name}</strong>
                    <span className="soft line">{user.email}</span>
                    {!user.confirmed && <span className="soft line">Email not confirmed</span>}
                    {user.blocked && <span className="error line">Blocked</span>}
                  </td>
                  <td>{user.role === "admin" ? "Admin" : "Learner"}{user.certificate && <span className="soft line">{user.certificate}</span>}</td>
                  <td className="time">
                    {user.lastSeen ? formatTime(user.lastSeen) : "None yet"}
                    {user.devices > 0 && <span className="soft line">{user.devices} {user.devices === 1 ? "device" : "devices"} signed in</span>}
                  </td>
                  <td className="time">{formatTime(user.createdAt)}</td>
                  <td>
                    {user.me ? (
                      <span className="soft">This is you</span>
                    ) : (
                      <div className="actions">
                        {user.blocked ? (
                          <button onClick={() => change(user, "unblock")}>Unblock</button>
                        ) : (
                          <>
                            <button onClick={() => change(user, user.role === "admin" ? "remove-admin" : "make-admin")}>{user.role === "admin" ? "Remove admin" : "Make admin"}</button>
                            {user.devices > 0 && <button onClick={() => change(user, "sign-out")}>Sign out</button>}
                            <button onClick={() => change(user, "block")}>Block</button>
                          </>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
