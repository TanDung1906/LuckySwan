import { DucklingFromSide } from "./Cygnet";
import "./egg.css";

const shell = { fill: "#fffaf0", stroke: "#d9b08c", strokeWidth: 5, strokeLinejoin: "round" } as const;
const crack = "M-33 6L-21 -3L-11 7L1 -3L12 7L22 -3L33 6";

/** Not done yet: an egg like the ones in the nest. */
export const Egg = () => (
  <svg viewBox="-38 -48 76 96" aria-hidden="true">
    <path d="M0 -44C20 -44 33 -12 33 10C33 32 18 44 0 44S-33 32 -33 10C-33 -12 -20 -44 0 -44Z" {...shell} />
    <g fill="#ffc3d3"><circle cx="-12" cy="-14" r="6" /><circle cx="13" cy="4" r="7" /><circle cx="-10" cy="22" r="5" /></g>
  </svg>
);

/** The reward after a quick check: the egg opens and a duckling looks out. */
export const Hatch = () => (
  <svg className="hatch" viewBox="-60 -72 120 122" aria-hidden="true">
    <g className="hatch-duckling"><g transform="translate(-37 -46)"><DucklingFromSide /></g></g>
    <g className="hatch-top">
      <path d={`${crack}C31 -20 18 -44 0 -44S-31 -20 -33 6Z`} {...shell} />
      <circle cx="-8" cy="-22" r="6" fill="#ffc3d3" />
    </g>
    <path d={`${crack}C36 32 18 44 0 44S-36 32 -33 6Z`} {...shell} />
    <g fill="#ffc3d3"><circle cx="14" cy="18" r="6" /><circle cx="-11" cy="26" r="5" /></g>
  </svg>
);
