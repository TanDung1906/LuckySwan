/** A baby swan that swims while something loads. Always put text next to it. */
export function Cygnet() {
  return (
    <svg className="cygnet" viewBox="-6 -4 88 68" aria-hidden="true">
      <g className="swimmer">
        <path className="down" d="M0 26C6 32 12 32 20 29C32 25 44 28 50 34C56 44 46 55 28 55C10 55 0 44 0 26Z" />
        <path className="neck" d="M44 42C58 34 46 22 53 12" />
        <ellipse className="down" cx="55" cy="11" rx="10.5" ry="9" />
        <path d="M63 8C68 9 72 11 75 13C74 17 67 18 62 16Z" fill="#4a1528" />
        <circle cx="58" cy="9" r="2" fill="#4a1528" />
        <path className="wing" d="M10 38C20 32 34 34 42 41C34 50 18 50 10 38Z" />
      </g>
      <path className="water" d="M-28 56Q-17 50 -6 56T16 56T38 56T60 56T82 56T104 56T126 56" />
    </svg>
  );
}
