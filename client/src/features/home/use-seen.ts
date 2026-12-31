import { useEffect, useState } from "react";
import type { Growth } from "./growth";

const KEY = "duck";

/** How the duckling was the last time Home was open in this browser. */
export function useSeen(now: Growth | null) {
  const [before] = useState(read);
  const next = now && JSON.stringify(now);
  useEffect(() => {
    try {
      if (next) localStorage.setItem(KEY, next);
    } catch { /* no storage: the bird is just already there */ }
  }, [next]);
  return before;
}

// shortcut: one duck per browser, not per account; keep it on the server when people share a computer
function read(): Growth | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
}
