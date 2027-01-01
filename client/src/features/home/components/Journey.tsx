import type { CSSProperties } from "react";
import { t } from "../../../shared/language";
import lotus from "../assets/lotus.svg";
import pad from "../assets/pad.svg";
import shore from "../assets/shore.svg";
import { marks, MOST } from "../../../shared/marks";
import { type Growth, newsOf, swimOf } from "../growth";
import { GrowingSwan, Nest } from "./GrowingSwan";

const route = "M0 7Q12.5 1 25 7T50 7T75 7T100 7";

/** The learner on the lake. The egg waits on the shore, study opens it, and a better score takes the bird over the water to the lotus. */
export function Journey({ now, before, text }: { now: Growth; before: Growth | null; text: string }) {
  const { stage, swim } = now;
  const news = newsOf(before, now);
  const style = { "--swim": swim, "--bird": placeOf(now), "--swam": before?.swim ?? 0, "--from": placeOf(before ?? now) } as CSSProperties;
  return (
    <div className={`journey stage-${stage} ${swim > 0.4 ? "far" : ""} ${news}`} style={style}>
      <img className="shore" src={shore} alt="" />
      <div className="route">
        <svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path d={route} /></svg>
        <svg className="swum" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path d={route} /></svg>
        <ol aria-label={t("Points where the duckling grows")}>
          {marks.map((mark) => <li key={mark} style={{ left: `${100 * swimOf(mark)}%` }}><img src={pad} alt="" />{mark}</li>)}
          <li className="goal"><img src={lotus} alt="" />{MOST}</li>
        </ol>
      </div>
      <Nest hatched={stage > 0} opening={news === "hatching"} />
      <GrowingSwan stage={stage} />
      <div className="speech">
        <div className="cloud">
          <svg viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true"><path d="M50 116C20 120 5 95 22 77C4 55 26 29 55 38C66 9 112 3 137 23C158 0 208 3 221 27C253 15 288 36 276 64C300 82 290 116 258 114C246 142 201 147 179 130C152 151 104 149 92 129C75 139 57 133 50 116Z" /></svg>
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
}

/** From 0, the left end, to 1, the lotus. */
function placeOf({ stage, walk, swim }: Growth) {
  return stage < 2 ? `calc(var(--water) * ${0.6 + 0.2 * walk})` : `calc(var(--water) + (1 - var(--water)) * ${swim})`;
}
