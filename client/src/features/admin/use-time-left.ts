import { useEffect, useState } from "react";
import { makeClock } from "./time-left";

/** The time left for a text that ends with a percentage. It counts down every second. */
export function useTimeLeft(text: string) {
  const [timeLeft] = useState(makeClock);
  const [left, setLeft] = useState("");
  useEffect(() => {
    const count = () => setLeft(timeLeft(text, Date.now()));
    count();
    const timer = setInterval(count, 1000);
    return () => clearInterval(timer);
  }, [text, timeLeft]);
  return left;
}
