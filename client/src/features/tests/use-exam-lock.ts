import { useEffect, useRef, useState } from "react";

export type Reason = "left" | "copy";
type Keyboard = { lock?: () => Promise<void>; unlock?: () => void };
const keyboard = (navigator as Navigator & { keyboard?: Keyboard }).keyboard;

/** Fills the whole screen, like F11. Call it from a click, or the browser refuses. False when it refused. A phone that cannot do it goes on without. */
export async function enterFullScreen() {
  if (!document.fullscreenEnabled) return true;
  try {
    await document.documentElement.requestFullscreen({ navigationUI: "hide" });
  } catch {
    return false;
  }
  // Chrome and Edge then also give us Alt+Tab, Ctrl+T and a short Escape. Other browsers do not have this.
  await keyboard?.lock?.().catch(() => {});
  return true;
}

export function leaveFullScreen() {
  keyboard?.unlock?.();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}

const isAway = () => document.hidden || !document.hasFocus() || (document.fullscreenEnabled && !document.fullscreenElement);

/** While it is on, tells when the learner leaves the exam or uses copy and paste. No page can stop every way out, so the exam counts them. */
export function useExamLock(isOn: boolean, onBreak: (reason: Reason) => void) {
  const latest = useRef(onBreak);
  latest.current = onBreak;
  useEffect(() => {
    if (!isOn) return;
    let timer = 0;
    let goesForward = false;
    // Wait a moment: a refresh also hides the page, and that is not leaving.
    const look = () => {
      clearTimeout(timer);
      if (isAway()) timer = window.setTimeout(() => { if (isAway()) latest.current("left"); }, 400);
    };
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const isCommand = event.ctrlKey || event.metaKey;
      if (isCommand || event.altKey || /^f\d+$/.test(key)) event.preventDefault();
      if (event.repeat) return;
      const isOldCopy = (isCommand && key === "insert") || (event.shiftKey && (key === "insert" || key === "delete"));
      if (isOldCopy || (isCommand && ["c", "x", "v"].includes(key))) latest.current("copy");
      else if (key === "tab" && (event.altKey || isCommand)) latest.current("left");
    };
    const stop = (event: Event) => event.preventDefault();
    // The back button of the mouse: go forward again before the router sees it.
    const onBack = (event: PopStateEvent) => {
      event.stopImmediatePropagation();
      if (goesForward) goesForward = false;
      else {
        goesForward = true;
        history.go(1);
        latest.current("left");
      }
    };
    const stopped = ["copy", "cut", "paste", "contextmenu", "dragstart"];
    for (const name of stopped) document.addEventListener(name, stop);
    for (const name of ["visibilitychange", "fullscreenchange"]) document.addEventListener(name, look);
    window.addEventListener("blur", look);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("popstate", onBack, true);
    return () => {
      clearTimeout(timer);
      for (const name of stopped) document.removeEventListener(name, stop);
      for (const name of ["visibilitychange", "fullscreenchange"]) document.removeEventListener(name, look);
      window.removeEventListener("blur", look);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("popstate", onBack, true);
    };
  }, [isOn]);
}

/** Whether the exam can be shown already, because the button that started it filled the screen. */
export const useBegun = () => useState(() => document.fullscreenElement !== null);
