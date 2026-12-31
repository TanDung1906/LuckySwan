import { Link, NavLink } from "react-router";
import { Logo } from "../shared/components/Logo";
import type { User } from "../shared/user";

type Props = { user?: User; isVisitor: boolean; onSignOut: () => void };

/** Learners get their pages and their account. Visitors read about the site and can join. */
export function Header({ user, isVisitor, onSignOut }: Props) {
  return (
    <header className="app-bar">
      <div className="wrap app-header">
        <Link className="home-link" to="/"><Logo /></Link>
        {isVisitor && (
          <>
            <nav aria-label="Main">
              <NavLink to="/about">About us</NavLink>
              <NavLink to="/help">Help</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </nav>
            <div className="join">
              <Link to="/login">Sign in</Link>
              <Link className="button main" to="/signup">Create account</Link>
            </div>
          </>
        )}
        {user && (
          <>
            <nav aria-label="Main">
              <NavLink to="/" end>Today</NavLink>
              <NavLink to="/learn">Learn</NavLink>
              <NavLink to="/words">Words</NavLink>
              <NavLink to="/tests">Tests</NavLink>
              <NavLink to="/progress">Progress</NavLink>
              <NavLink to="/about">About us</NavLink>
            </nav>
            <button type="button" className="account" popoverTarget="account-menu" aria-label={`Account of ${user.name}`}>
              <span className="initial" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
              <span className="account-name">{user.name}</span>
              <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.5L6 6l4.5-4.5" /></svg>
            </button>
            <div id="account-menu" popover="auto" onClick={(event) => event.currentTarget.hidePopover()}>
              <p><strong>{user.name}</strong>{user.certificate && <span className="soft">Studying for {user.certificate}</span>}</p>
              <Link to="/profile">Profile</Link>
              <Link to="/help">Help</Link>
              <Link to="/contact">Contact</Link>
              <button type="button" onClick={onSignOut}>Sign out</button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
