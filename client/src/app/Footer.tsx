import { Link } from "react-router";
import { Logo } from "../shared/components/Logo";

export function Footer() {
  return (
    <footer className="app-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-about">
            <Logo />
            <p className="soft">Practice for TOEIC Listening and Reading, a little every day.</p>
          </div>
          <nav aria-labelledby="footer-learn">
            <h2 id="footer-learn">Study</h2>
            <Link to="/">Today</Link>
            <Link to="/learn">Learn</Link>
            <Link to="/tests">Tests</Link>
            <Link to="/progress">Progress</Link>
          </nav>
          <nav aria-labelledby="footer-practice">
            <h2 id="footer-practice">Practice</h2>
            <Link to="/tests?skill=listening" onClick={() => window.scrollTo(0, 0)}>Listening</Link>
            <Link to="/tests?skill=reading" onClick={() => window.scrollTo(0, 0)}>Reading</Link>
            <Link to="/placement-test">Placement test</Link>
          </nav>
          <nav aria-labelledby="footer-about">
            <h2 id="footer-about">LuckySwan</h2>
            <Link to="/about">About us</Link>
            <Link to="/help">Help</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
        </div>
        <div className="footer-end soft">
          <p>© {new Date().getFullYear()} LuckySwan</p>
          <p>TOEIC is a trademark of ETS. LuckySwan is not affiliated with ETS.</p>
        </div>
      </div>
    </footer>
  );
}
