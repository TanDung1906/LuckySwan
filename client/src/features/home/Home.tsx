import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { post } from "../../shared/api";
import { Logo } from "../../shared/components/Logo";
import "./home.css";

export function Home() {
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
    <main className="home">
      <title>LuckySwan</title>
      <Logo />
      <p className="error" role="alert">{error}</p>
      {name && (
        <>
          <h1>Hello, {name}</h1>
          <button type="button" onClick={signOut}>Sign out</button>
        </>
      )}
    </main>
  );
}
