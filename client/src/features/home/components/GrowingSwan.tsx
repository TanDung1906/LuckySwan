import { DucklingFromSide, RunningDuckling } from "../../../shared/components/Cygnet";
import swanFamily from "../../../shared/assets/swan-family.svg";

/** The learner: first in the egg, then a duckling that walks on the shore, swims, and grows with the score. From 850 it is a swan with its own ducklings. */
export function GrowingSwan({ stage }: { stage: number }) {
  if (stage >= 5) return <img className="bird" src={swanFamily} alt="" />;
  if (stage === 0) return null; // still in the nest
  if (stage === 1) return <div className="bird walking"><RunningDuckling /></div>;
  return (
    <svg className="bird" viewBox={stage < 3 ? "-8 -24 90 94" : stage === 3 ? "4 22 266 204" : "4 14 272 212"} aria-hidden="true">
      <g className="bob">{stage < 3 ? <DucklingFromSide /> : stage === 3 ? <BigDuckling /> : <YoungSwan />}</g>
      <path d={stage < 3 ? "M4 63Q36 69 70 63" : "M20 214Q130 230 246 214"} fill="none" stroke="#fff" strokeWidth={stage < 3 ? 2 : 4} strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

const shell = { fill: "#fffaf0", stroke: "#e9cdb0", strokeWidth: 3, strokeLinejoin: "round" } as const;

/** It stays on the shore with three eggs. Yours is in the middle and opens when you study, the others sleep on. */
export function Nest({ hatched, opening }: { hatched: boolean; opening: boolean }) {
  return (
    <svg className="nest" viewBox="-8 18 240 166" aria-hidden="true">
      <ellipse cx="112" cy="134" rx="98" ry="17" fill="#99683f" />
      {["translate(50 108) rotate(-14)", "translate(174 108) rotate(14)"].map((place) => (
        <g key={place} transform={place}>
          <path {...shell} d="M0 -44C20 -44 33 -12 33 10C33 32 18 44 0 44S-33 32 -33 10C-33 -12 -20 -44 0 -44Z" />
          <path d="M-15 2Q-10 7 -5 2M5 2Q10 7 15 2" fill="none" stroke="#c9a58a" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-12" cy="-16" r="4" fill="#ffc3d3" /><circle cx="12" cy="-24" r="3" fill="#ffc3d3" />
        </g>
      ))}
      <g className={hatched ? "" : "egg"}>
        {!hatched && (
          <g className="head">
            <circle cx="112" cy="82" r="36" fill="#ffd95e" stroke="#efb53c" strokeWidth="3" />
            <g className="eye">
              <ellipse cx="126" cy="80" rx="6.5" ry="7.5" fill="#3b1a28" />
              <circle cx="124" cy="77" r="2.4" fill="#fff" />
            </g>
            <ellipse cx="111" cy="95" rx="8.5" ry="5.5" fill="#ffa9b8" />
            <path d="M144 84C152 80 162 85 166 91C160 97 150 97 142 93Z" fill="#f7923a" stroke="#dd7420" strokeWidth="3" strokeLinejoin="round" />
          </g>
        )}
        {(!hatched || opening) && <g className={hatched ? "cap off" : "head"}><path {...shell} d="M76 68C78 40 94 26 113 26C132 26 146 40 149 64L138 57L127 67L115 56L102 68L90 58Z" /></g>}
        <path {...shell} d="M66 104L80 113L93 101L107 114L121 102L135 113L147 101L158 107C160 138 142 160 112 160C82 160 64 136 66 104Z" />
        <circle cx="88" cy="126" r="4" fill="#ffc3d3" /><circle cx="134" cy="128" r="5" fill="#ffc3d3" />
      </g>
      <g transform="translate(-39 0) scale(1.35 1)">
        <path d="M38 132C42 168 72 180 112 180S182 168 186 132C162 152 62 152 38 132Z" fill="#c48f5f" stroke="#99683f" strokeWidth="3" strokeLinejoin="round" />
        <path d="M52 152C80 166 120 160 150 170M64 164C96 158 136 166 172 150M88 174C112 164 148 172 164 162" fill="none" stroke="#99683f" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const line = { strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Too big for the swim ring now, and the neck gets longer. */
function BigDuckling() {
  const down = { ...line, fill: "#ffe48f", stroke: "#efc257" };
  return (
    <>
      <path {...down} d="M14 118C30 134 58 140 92 138C130 136 152 128 160 100L222 92C224 118 238 138 234 164C228 196 186 210 136 210C74 210 20 180 14 118Z" />
      <path {...down} fill="#fff1c2" d="M44 146C76 124 136 128 172 156C152 190 84 190 44 146Z" />
      <path {...down} fill="none" d="M74 154C98 168 128 170 150 160" />
      <g className="head">
        <path {...down} fill="none" d="M188 36C182 28 176 26 170 28M196 34C192 26 188 24 182 23" />
        <circle {...down} cx="196" cy="72" r="38" />
        <g className="eye">
          <ellipse cx="212" cy="66" rx="6.5" ry="7.5" fill="#3b1a28" />
          <circle cx="210" cy="63" r="2.4" fill="#fff" />
        </g>
        <ellipse cx="197" cy="84" rx="9" ry="6" fill="#ffa9b8" />
        <path {...line} strokeWidth="3" fill="#f7923a" stroke="#dd7420" d="M231 66C242 62 256 68 264 76C254 84 240 84 230 80Z" />
      </g>
    </>
  );
}

/** Nearly there: the shape of a swan, still with some yellow down. */
function YoungSwan() {
  return (
    <>
      <path {...line} fill="#fff6dc" stroke="#f0d79a" d="M232 56C230 38 212 28 196 36C178 46 180 74 192 98C204 118 210 132 198 148C184 160 160 150 132 146C98 140 60 138 22 108C24 128 30 140 40 150C32 148 24 146 16 140C30 186 80 210 140 210C200 210 238 190 242 154C246 122 216 98 213 78C212 68 218 64 226 63C230 62 233 60 232 56Z" />
      <path {...line} fill="#fff" stroke="#f0d79a" d="M40 138C74 114 146 120 188 156C166 190 94 192 40 138Z" />
      <path {...line} fill="none" stroke="#f0d79a" d="M66 146C96 164 138 168 168 154" />
      <path {...line} fill="none" stroke="#efc257" d="M200 34C195 26 189 24 183 25M208 32C205 24 201 21 195 20" />
      <path {...line} strokeWidth="2.5" fill="#f7a23f" stroke="#e08a2c" d="M231 47L263 62C253 69 238 67 227 62Z" />
      <g className="eye">
        <circle cx="217" cy="48" r="4" fill="#3b1a28" />
        <circle cx="215.8" cy="46.6" r="1.4" fill="#fff" />
      </g>
      <ellipse cx="207" cy="58" rx="6" ry="4" fill="#ffb3c0" />
    </>
  );
}
