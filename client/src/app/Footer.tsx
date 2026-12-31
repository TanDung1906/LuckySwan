import { Link } from "react-router";
import { Logo } from "../shared/components/Logo";
import type { User } from "../shared/user";
import { t } from "../shared/language";

/** Only links that work for this person. */
export function Footer({ user }: { user?: User }) {
  return (
    <footer className="app-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-about">
            <Logo />
            <p className="soft">{t("Practice for TOEIC Listening and Reading, a little every day.")}</p>
          </div>
          <nav aria-labelledby="footer-study">
            <h2 id="footer-study">{t("Study")}</h2>
            {user ? <Link to="/">{t("Today")}</Link> : <><Link to="/signup">{t("Create account")}</Link><Link to="/login">{t("Sign in")}</Link></>}
            {user?.canLearn && <><Link to="/learn">{t("Learn")}</Link><Link to="/words">{t("Words")}</Link><Link to="/tests">{t("Tests")}</Link></>}
          </nav>
          <nav aria-labelledby="footer-help">
            <h2 id="footer-help">{t("Help")}</h2>
            <Link to="/help">{t("Questions")}</Link>
            <Link to="/contact">{t("Contact")}</Link>
          </nav>
          <nav aria-labelledby="footer-about">
            <h2 id="footer-about">LuckySwan</h2>
            <Link to="/about">{t("About us")}</Link>
            <Link to="/privacy">{t("Privacy")}</Link>
            <Link to="/terms">{t("Terms")}</Link>
          </nav>
        </div>
        <div className="footer-end soft">
          <p>© {new Date().getFullYear()} LuckySwan</p>
          <p>{t("TOEIC is a trademark of ETS. LuckySwan is not affiliated with ETS.")}</p>
        </div>
      </div>
    </footer>
  );
}
