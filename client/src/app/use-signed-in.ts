import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAsk } from "../shared/components/use-ask";
import { act, notify } from "../shared/notify";
import { getLanguage, setLanguage, t } from "../shared/language";
import type { User } from "../shared/user";

/** Loads the signed-in user. Sends visitors without a session to the sign-in page, unless they may stay. */
export function useSignedIn(visitorsMayStay = false) {
  const navigate = useNavigate();
  const [user, setUser] = useState<User>();
  const [isVisitor, setIsVisitor] = useState(false);
  const [error, setError] = useState("");
  const [ask, popup] = useAsk();

  useEffect(() => {
    async function loadUser() {
      const response = await fetch("/api/auth/me");
      if (response.status === 401) {
        if (visitorsMayStay) setIsVisitor(true);
        else navigate("/login", { replace: true });
      }
      else if (response.ok) {
        const user: User = await response.json();
        if (user.role === "admin") setLanguage("en", false);
        else setLanguage(user.language ?? getLanguage());
        setUser(user);
      }
      else throw new Error(`Status ${response.status}`);
    }
    loadUser().catch(() => setError(t("We could not load your page. Refresh to try again.")));
  }, [navigate, visitorsMayStay]);

  // The account was made inactive, or the time to stay signed in ran out, while a page was open.
  useEffect(() => {
    function leave() {
      notify(t("You are signed out. Sign in again to go on."), "error");
      navigate("/login", { replace: true });
    }
    window.addEventListener("signed-out", leave);
    return () => window.removeEventListener("signed-out", leave);
  }, [navigate]);

  async function signOut() {
    if (!(await ask({ title: t("Sign out?"), text: t("Your work is saved."), action: t("Sign out") }))) return;
    if (await act("/api/auth/logout", {}, t("You are signed out."))) navigate("/login", { replace: true });
  }

  return { user, setUser, isVisitor, error, signOut, popup };
}
