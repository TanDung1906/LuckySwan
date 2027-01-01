import { Link, NavLink } from "react-router";
import { Logo } from "../shared/components/Logo";
import { ChooseLanguage } from "../shared/components/ChooseLanguage";
import type { User } from "../shared/user";
import { t } from "../shared/language";
import { Bell } from "./Bell";

type Props = { user?: User; isVisitor: boolean; onSignOut: () => void };

/** Learners get their pages and their account. Visitors read about the site and can join. */
export function Header({ user, isVisitor, onSignOut }: Props) {
  return (
    <header className="app-bar">
      <div className="wrap app-header">
        <Link className="home-link" to="/"><Logo /></Link>
        {isVisitor && (
          <>
            <nav aria-label={t("Main")}>
              <NavLink to="/about">{t("About us")}</NavLink>
              <NavLink to="/help">{t("Help")}</NavLink>
              <NavLink to="/contact">{t("Contact")}</NavLink>
            </nav>
            <div className="join">
              <ChooseLanguage />
              <Link to="/login">{t("Sign in")}</Link>
              <Link className="button main" to="/signup">{t("Create account")}</Link>
            </div>
          </>
        )}
        {user && (
          <>
            <nav aria-label={t("Main")}>
              <NavLink to="/" end>{t("Today")}</NavLink>
              {user.canLearn && (
                <>
                  <NavLink to="/learn">{t("Learn")}</NavLink>
                  <NavLink to="/words">{t("Words")}</NavLink>
                  <NavLink to="/tests">{t("Tests")}</NavLink>
                </>
              )}
            </nav>
            {user.role !== "admin" && <><ChooseLanguage signedIn /><Bell /></>}
            <button type="button" className="account" popoverTarget="account-menu" aria-label={t("Account of {name}", { name: user.name })}>
              <span className="initial" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
              <span className="account-name">{user.name}</span>
              <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.5L6 6l4.5-4.5" /></svg>
            </button>
            <div id="account-menu" popover="auto" onClick={(event) => event.currentTarget.hidePopover()}>
              <p><strong>{user.name}</strong>{user.certificate && <span className="soft">{t("Studying for {certificate}", { certificate: user.certificate })}</span>}</p>
              <Link to="/help">{t("Help")}</Link>
              <Link to="/contact">{t("Contact")}</Link>
              <Link to="/about">{t("About us")}</Link>
              <button type="button" onClick={onSignOut}>{t("Sign out")}</button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
