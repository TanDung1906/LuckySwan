import { Link } from "react-router";
import { t, type Text } from "../../shared/language";

type Props<T extends Text> = { back: { to: string; text: string }; steps: readonly T[]; step: T; locked?: T; onStep: (step: T) => void };

/** The steps of this page. The learner can go to any of them, but not to one that is locked. */
export function StepBar<T extends Text>({ back, steps, step, locked, onStep }: Props<T>) {
  return (
    <div className="lesson-bar">
      <div className="wrap">
        <Link className="button small" to={back.to}>{back.text}</Link>
        <ol>
          {steps.map((one) => (
            <li key={one} aria-current={one === step ? "step" : undefined}><button type="button" disabled={one === locked} onClick={() => onStep(one)}>{t(one)}</button></li>
          ))}
        </ol>
      </div>
    </div>
  );
}
