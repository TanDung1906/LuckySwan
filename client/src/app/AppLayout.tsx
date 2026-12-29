import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { post } from "../shared/api";
import { Cygnet } from "../shared/components/Cygnet";
import { Logo } from "../shared/components/Logo";

/** Header for signed-in pages. Sends visitors without a session to the sign-in page. */
export function AppLayout() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUser() {
      const response = await fetch("/api/auth/me");
      if (response.status === 401) navigate("/login", { replace: true });
      else if (response.ok) setName((await response.json()).name);
      else throw new Error(`Status ${response.status}`);
    }
    loadUser().catch(() => setError("We could not load your page. Refresh to try again."));
  }, [navigate]);

  async function signOut() {
    const { status } = await post("/api/auth/logout", {});
    if (status === 204) navigate("/login", { replace: true });
    else setError("We could not sign you out. Try again in a moment.");
  }

  return (
    <>
      <header className="wrap app-header">
        <Logo />
        {name && (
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
      {!name && !error && (
        <div className="loading" role="status">
          <Cygnet />
          Loading your page...
        </div>
      )}
      {name && <Outlet context={name} />}
    </>
  );
}
