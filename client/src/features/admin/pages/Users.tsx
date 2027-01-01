import { useState } from "react";
import { useSearchParams } from "react-router";
import { act } from "../../../shared/notify";
import { SearchBox } from "../../../shared/components/SearchBox";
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

const questions: Record<Change, (name: string) => Question> = {
  "make-admin": (name) => ({ title: `Make ${name} an admin?`, text: "They can change papers and users, but no longer see the learning pages.", action: "Make admin" }),
  block: (name) => ({ title: `Make ${name} inactive?`, text: "They are signed out and cannot sign in. Everything they learned stays.", action: "Make inactive" }),
  "remove-admin": (name) => ({ title: `Remove ${name} as an admin?`, text: "They become a learner and no longer see the admin pages.", action: "Remove admin" }),
  unblock: (name) => ({ title: `Make ${name} active?`, text: "They can sign in again and go on where they stopped.", action: "Make active" }),
  "sign-out": (name) => ({ title: `Sign out ${name}?`, text: "They are signed out on every device and can sign in again.", action: "Sign out" }),
};

const news: Record<Change, (name: string) => string> = {
  "make-admin": (name) => `${name} is an admin now.`,
  "remove-admin": (name) => `${name} is a learner now.`,
  block: (name) => `${name} is inactive.`,
  unblock: (name) => `${name} is active again.`,
  "sign-out": (name) => `${name} is signed out.`,
};

export function Users() {
  const [search, setSearch] = useState("");
  const [params, setParams] = useSearchParams();
  const status = params.get("status") ?? "";
  const { data, error, load } = useData<Row[]>(`/api/admin/users?${new URLSearchParams({ search, status })}`);
  const [ask, popup] = useAsk();

  async function change(user: Row, action: Change) {
    if (!(await ask(questions[action](user.name)))) return;
    await act(`/api/admin/users/${user.id}/${action}`, {}, news[action](user.name));
    await load();
  }

  return (
    <>
      <title>Users - LuckySwan admin</title>
      <h1>Users</h1>
      {popup}
      <div className="filters">
        <SearchBox label="Find a name or email" onSearch={setSearch} />
        <label>
          Show
          <select value={status} onChange={(event) => setParams(event.target.value ? { status: event.target.value } : {})}>
            <option value="">All accounts</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
      </div>
      <p className="error" role="alert">{error}</p>
      {data?.length === 0 && <p className="soft">No user matches.</p>}
      {data && data.length > 0 && (
        <div className="table">
          <table>
            <thead><tr><th>User</th><th>Status</th><th>Role</th><th>Last activity</th><th><span className="hidden">Actions</span></th></tr></thead>
            <tbody>
              {data.map((user) => (
                <tr key={user.id}>
                  <td>
                    <strong>{user.name}</strong>
                    <span className="soft line email">{user.email}</span>
                    <span className="soft line">Joined {formatTime(user.createdAt)}</span>
                    {!user.confirmed && <span className="soft line">Email not confirmed</span>}
                  </td>
                  <td><span className={user.blocked ? "status" : "status is-active"}>{user.blocked ? "Inactive" : "Active"}</span></td>
                  <td>{user.role === "admin" ? "Admin" : "Learner"}{user.certificate && <span className="soft line">{user.certificate}</span>}</td>
                  <td className="time">
                    {user.lastSeen ? formatTime(user.lastSeen) : "None yet"}
                    {user.devices > 0 && <span className="soft line">{user.devices} {user.devices === 1 ? "device" : "devices"} signed in</span>}
                  </td>
                  <td>
                    {user.me ? (
                      <span className="soft">This is you</span>
                    ) : (
                      <div className="actions">
                        {user.blocked ? (
                          <button onClick={() => change(user, "unblock")}>Make active</button>
                        ) : (
                          <>
                            <button onClick={() => change(user, user.role === "admin" ? "remove-admin" : "make-admin")}>{user.role === "admin" ? "Remove admin" : "Make admin"}</button>
                            {user.devices > 0 && <button onClick={() => change(user, "sign-out")}>Sign out</button>}
                            <button onClick={() => change(user, "block")}>Make inactive</button>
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
