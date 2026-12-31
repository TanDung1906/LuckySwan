import type { CSSProperties } from "react";
import { t } from "../../../shared/language";
import shore from "../assets/shore.svg";
import { marks, MOST } from "../growth";
import { GrowingSwan, Nest } from "./GrowingSwan";

/** The learner on the lake. The egg waits on the shore, study opens it, and a better score takes the bird over the water to the end. */
export function Journey({ stage, way, text }: { stage: number; way: number; text: string }) {
  return (
    <div className={`journey stage-${stage} ${way > 0.5 ? "far" : ""}`} style={{ "--way": way, "--bird": stage === 1 ? 0.18 + 0.3 * way : way } as CSSProperties}>
      <img className="shore" src={shore} alt="" />
      <ol className="marks" aria-label={t("Points where the duckling grows")}>
        {[...marks, MOST].map((mark) => <li key={mark} className={way >= mark / MOST ? "passed" : ""} style={{ left: `${(100 * mark) / MOST}%` }}>{mark}</li>)}
      </ol>
      <Nest hatched={stage > 0} />
      <GrowingSwan stage={stage} />
      <div className="thought">
        <svg viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true"><path d="M50 116C20 120 5 95 22 77C4 55 26 29 55 38C66 9 112 3 137 23C158 0 208 3 221 27C253 15 288 36 276 64C300 82 290 116 258 114C246 142 201 147 179 130C152 151 104 149 92 129C75 139 57 133 50 116Z" /></svg>
        <p>{text}</p>
      </div>
    </div>
  );
}
