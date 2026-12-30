import { Navigate, NavLink, Outlet } from "react-router";
import { Cygnet } from "../shared/components/Cygnet";
import { Logo } from "../shared/components/Logo";
import type { UserContext } from "../shared/user";
import { useSignedIn } from "./use-signed-in";

/** Header for learners. Admins manage the site and do not study, so they go to their own pages. */
export function AppLayout() {
  const { user, setUser, error, signOut } = useSignedIn();

  if (user?.role === "admin") return <Navigate to="/admin" replace />;
  return (
    <>
      <header className="wrap app-header">
        <Logo />
        {user && (
          <nav aria-label="Main">
            <NavLink to="/" end>Today</NavLink>
            <NavLink to="/tests">Tests</NavLink>
            <NavLink to="/progress">Progress</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            <button type="button" onClick={signOut}>Sign out</button>
          </nav>
        )}
      </header>
      <p className="wrap error" role="alert">{error}</p>
      {!user && !error && (
        <div className="loading" role="status">
          <Cygnet />
          Loading your page...
        </div>
      )}
      {user && <Outlet context={{ user, setUser } satisfies UserContext} />}
    </>
  );
}
