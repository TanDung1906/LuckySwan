export type State = "new" | "once" | "known"; // an empty leaf, a bud, a flower

const PETAL = "M32 33C23 25 26 12 32 5C38 12 41 25 32 33Z";
const flower: [number, string][] = [[-68, "#d64a7a"], [68, "#d64a7a"], [-38, "#f28bac"], [38, "#f28bac"], [0, "#ffd0dd"]];
const bud: [number, string][] = [[-14, "#d64a7a"], [14, "#e66b93"], [0, "#ffb3c8"]];

/** A lesson on the pond: an empty leaf, a bud after one good day, a flower once it is known.
 * The leaf is in the middle of the box so it lines up with text, the flower rises above the box. */
export function Lily({ state }: { state: State }) {
  const isNew = state === "new";
  return (
    <svg className="lily" viewBox="0 13 64 44" aria-hidden="true">
      <path d="M32 35L58.3 31.2A28 11 0 1 1 51.8 27.2Z" fill={isNew ? "#e3f1e5" : "#7fae90"} stroke={isNew ? "#9cc6a9" : "#5f9374"} strokeWidth="1.6" strokeLinejoin="round" />
      {!isNew && <path d="M32 35L12 38M32 35L26 44M32 35L46 42" stroke="#a9cdb5" strokeWidth="1.4" strokeLinecap="round" />}
      <g className="lily-flower">
        {!isNew && (state === "once" ? bud : flower).map(([angle, color]) => (
          <path key={angle} d={PETAL} fill={color} transform={`rotate(${angle} 32 33)${state === "once" ? " translate(9.6 9.9) scale(.7)" : ""}`} />
        ))}
      </g>
    </svg>
  );
}
