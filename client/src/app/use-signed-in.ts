import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { post } from "../shared/api";
import type { User } from "../shared/user";

/** Loads the signed-in user. Sends visitors without a session to the sign-in page. */
export function useSignedIn() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User>();
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUser() {
      const response = await fetch("/api/auth/me");
      if (response.status === 401) navigate("/login", { replace: true });
      else if (response.ok) setUser(await response.json());
      else throw new Error(`Status ${response.status}`);
    }
    loadUser().catch(() => setError("We could not load your page. Refresh to try again."));
  }, [navigate]);

  async function signOut() {
    const { status } = await post("/api/auth/logout", {});
    if (status === 204) navigate("/login", { replace: true });
    else setError("We could not sign you out. Try again in a moment.");
  }

  return { user, setUser, error, signOut };
}
