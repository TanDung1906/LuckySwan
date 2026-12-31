import type { CSSProperties } from "react";

/** What is going on. When the text ends with a percentage, a swan family walks home along the bar. */
export function Progress({ text, left, detail }: { text: string; left?: string; detail?: string }) {
  const percent = /(\d+)%$/.exec(text)?.[1];
  return (
    <div className="progress">
      <p>{text}</p>
      <div className="walk" aria-hidden="true" style={{ "--at": Number(percent ?? 0) / 100 } as CSSProperties}>
        <SwanHouse />
        <div className="footprints">
          {Array.from({ length: 10 }, (_, step) => <i key={step} style={{ "--step": step } as CSSProperties} />)}
        </div>
        <div className="family"><SwanFamily /></div>
      </div>
      <progress max={100} value={percent && Number(percent)} aria-label={text} />
      {(left || detail) && <p className="time-left"><span>{left}</span><span>{detail}</span></p>}
    </div>
  );
}

function SwanFamily() {
  return (
    <svg className="cygnet" viewBox="-240 20 510 226" preserveAspectRatio="xMidYMax">
      {[-236, -112].map((x) => (
        <g key={x} transform={`translate(${x} 128) scale(1.5)`}>
          <Legs x={26} y={50} />
          <g className="swimmer">
            <path className="down" d="M0 26C6 32 12 32 20 29C32 25 44 28 50 34C56 44 46 55 28 55C10 55 0 44 0 26Z" />
            <path className="neck" d="M44 42C58 34 46 22 53 12" />
            <ellipse className="down" cx="55" cy="11" rx="10.5" ry="9" />
            <path d="M63 8C68 9 72 11 75 13C74 17 67 18 62 16Z" fill="#4a1528" />
          </g>
        </g>
      ))}
      <g transform="translate(118 200) scale(1.7)"><Legs x={0} y={0} /></g>
      <g className="mother">
        <path d="M232 46C230 30 212 22 198 30C180 40 182 66 194 90C206 114 212 130 200 146C186 160 160 150 132 146C98 140 60 138 22 108C24 128 30 140 40 150C32 148 24 146 16 140C30 186 80 212 140 212C200 212 238 190 242 152C246 118 214 92 212 70C211 60 218 56 226 56C230 55 233 51 232 46Z" />
        <path d="M230 41L264 57C254 64 238 61 227 56Z" fill="#f2a93b" />
        <circle cx="216" cy="40" r="4" fill="#4a1528" />
      </g>
    </svg>
  );
}

/** Two small feet that step in turn. */
function Legs({ x, y }: { x: number; y: number }) {
  return (
    <g className="legs">
      {[0, 11].map((side) => <path key={side} d={`M${x + side} ${y}v20l-4 4h14l-10 -4`} />)}
    </g>
  );
}

function SwanHouse() {
  return (
    <svg className="house" viewBox="0 0 48 43">
      <path d="M8 18h32v24H8z" fill="#ffd6e2" />
      <path d="M3 21L24 3L45 21" fill="none" stroke="#c2255c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 42V32a9 9 0 0 1 18 0v10z" fill="#4a1528" />
      <path d="M24 20c-5-3-4-7-1.5-7q1.5 0 1.5 1.5q0-1.5 1.5-1.5c2.5 0 3.5 4-1.5 7z" fill="#c2255c" />
    </svg>
  );
}
