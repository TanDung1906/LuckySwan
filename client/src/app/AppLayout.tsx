import type { ReactNode } from "react";
import { Navigate, Outlet } from "react-router";
import { RunningDuckling } from "../shared/components/Cygnet";
import type { UserContext } from "../shared/user";
import { ChatButton } from "./ChatButton";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { useSignedIn } from "./use-signed-in";
import { t } from "../shared/language";

type Props = {
  /** Everyone can read these pages. */
  isOpen?: boolean;
  /** What a visitor sees in place of the page. */
  visitorPage?: ReactNode;
};

/** The frame of the learning pages. Admins manage the site and do not study, so they go to their own pages. */
export function AppLayout({ isOpen = false, visitorPage }: Props) {
  const { user, setUser, isVisitor, error, signOut, popup } = useSignedIn(isOpen || Boolean(visitorPage));

  if (user?.role === "admin" && !isOpen) return <Navigate to="/admin" replace />;
  const page = isVisitor && visitorPage ? visitorPage : (user || isOpen) && <Outlet context={{ user, setUser } as UserContext} />;
  return (
    <div className="app">
      {popup}
      <Header user={user} isVisitor={isVisitor} onSignOut={signOut} />
      {!isOpen && error && <p className="wrap error" role="alert">{error}</p>}
      {!page && !error && (
        <div className="loading" role="status">
          <RunningDuckling />
          {t("Loading your page...")}
        </div>
      )}
      {page}
      {page && <Footer user={user} />}
      {user && <ChatButton />}
    </div>
  );
}
