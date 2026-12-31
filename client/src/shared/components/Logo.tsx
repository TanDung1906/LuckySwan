export function Logo() {
  return (
    <span className="logo" role="img" aria-label="LuckySwan">
      Lucky
      <Swan />
      wan
    </span>
  );
}

/** The swan of the logo, also used on its own. */
export function Swan() {
  return (
    <svg viewBox="0 0 48 60" aria-hidden="true">
      <path d="M3 41C8 45 16 43 23 42C31 41 34 38 31 32C27 26 11 26 11 14C11 5 20 1 27 4C32 6 34 10 33 14L25 15C24 11 19 11 19 15C19 22 41 22 42 39C43 51 33 58 22 57C11 56 4 50 3 41Z" fill="#c2255c" />
      <path d="M32 7L46 14L31 15Z" fill="#f2a93b" />
      <circle cx="27" cy="9" r="1.7" fill="#fff" />
      <path d="M12 49C18 44 27 45 34 43C31 51 20 54 12 49Z" fill="#ffd6e2" />
    </svg>
  );
}
