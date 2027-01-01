import type { Reason } from "./use-exam-lock";

/** A warning that the server did not answer yet. The key lets the server count it once, however often it is sent. */
export type Waiting = { id: string; reason: Reason; key: string };
const PLACE = "exam-warning";

// The browser keeps it, so closing the page without a connection does not lose it. Storage can be switched off.
export function keepWarning(waiting: Waiting | null) {
  try {
    if (waiting) localStorage.setItem(PLACE, JSON.stringify(waiting));
    else localStorage.removeItem(PLACE);
  } catch { /* then it lives only in the page */ }
}

export function findWarning(id: string): Waiting | null {
  try {
    const waiting: Waiting | null = JSON.parse(localStorage.getItem(PLACE) ?? "null");
    return waiting?.id === id ? waiting : null;
  } catch {
    return null;
  }
}
