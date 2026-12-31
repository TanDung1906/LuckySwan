import { useEffect, useRef, useState } from "react";
import { clock } from "../clock";
import { t } from "../language";

type Props = { seconds: number; onEnd: () => void };

/** Counts down to a fixed moment, so a sleeping tab still shows the right time. */
export function Countdown({ seconds, onEnd }: Props) {
  const [end] = useState(() => Date.now() + seconds * 1000);
  const [left, setLeft] = useState(seconds);
  const latestOnEnd = useRef(onEnd);
  latestOnEnd.current = onEnd;

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Math.max(0, (end - Date.now()) / 1000);
      setLeft(now);
      if (now > 0) return;
      clearInterval(timer);
      latestOnEnd.current();
    }, 500);
    return () => clearInterval(timer);
  }, [end]);

  return <p className={left < 300 ? "test-clock late" : "test-clock"} role="timer">{clock(left)} <span>{t("left")}</span></p>;
}
