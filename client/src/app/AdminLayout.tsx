import { Navigate, NavLink, Outlet } from "react-router";
import { JobNote } from "../features/admin/components/JobNote";
import { JobProvider } from "../features/admin/job";
import { RunningDuckling } from "../shared/components/Cygnet";
import { Logo } from "../shared/components/Logo";
import { useSignedIn } from "./use-signed-in";

/** Side menu for admin pages. The server checks the role again on every request. */
export function AdminLayout() {
  const { user, error, signOut, popup } = useSignedIn();

  if (user && user.role !== "admin") return <Navigate to="/" replace />;
  const page = (
    <div className="admin">
      {popup}
      <header>
        <Logo />
        {user && (
          <nav aria-label="Admin">
            <NavLink to="/admin" end>Overview</NavLink>
            <NavLink to="/admin/papers">Papers</NavLink>
            <NavLink to="/admin/to-check">To check</NavLink>
            <NavLink to="/admin/questions">Questions</NavLink>
            <NavLink to="/admin/lessons">Lessons</NavLink>
            <NavLink to="/admin/words">Words</NavLink>
            <NavLink to="/admin/users">Users</NavLink>
            <NavLink to="/admin/notices">Notices</NavLink>
            <NavLink to="/admin/messages">Messages</NavLink>
            <NavLink to="/admin/logs">Logs</NavLink>
          </nav>
        )}
        {user && <JobNote />}
        {user && (
          <div className="admin-account">
            <span>{user.name}</span>
            <button type="button" onClick={signOut}>Sign out</button>
          </div>
        )}
      </header>
      <main>
        <p className="error" role="alert">{error}</p>
        {!user && !error && <div className="loading" role="status"><RunningDuckling />Loading your page...</div>}
        {user && <Outlet />}
      </main>
    </div>
  );
  return user ? <JobProvider>{page}</JobProvider> : page;
}
