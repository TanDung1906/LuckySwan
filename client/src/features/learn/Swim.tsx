import type { CSSProperties } from "react";
import { DucklingFromSide } from "../../shared/components/Cygnet";

/** The duckling swims on with each right answer, and hops. The text next to it says the same, so a screen reader skips this. */
export function Swim({ done, all, hops }: { done: number; all: number; hops: boolean }) {
  return (
    <div className="swim" style={{ "--at": done / all } as CSSProperties} aria-hidden="true">
      <svg className={hops ? "hops" : undefined} viewBox="-6 -22 86 86"><DucklingFromSide /></svg>
    </div>
  );
}
