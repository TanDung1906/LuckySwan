import { useSyncExternalStore } from "react";
import { names } from "./names.vi";
import { vi } from "./vi";

export type Language = "vi" | "en";
/** Any text of the site. It is written in English in the code, and vi.ts has the Vietnamese one. */
export type Text = keyof typeof vi;

const KEY = "language";
let language: Language = "vi"; // the learners are Vietnamese, and many are beginners
try {
  if (localStorage.getItem(KEY) === "en") language = "en";
} catch {} // no storage in tests, or the browser blocks it
const listeners = new Set<() => void>();
const showLanguage = () => { if (typeof document !== "undefined") document.documentElement.lang = language; };
showLanguage();

export const getLanguage = () => language;

/** The browser remembers it for the pages before the sign-in. `remember` is false for admins, whose pages are only in English. */
export function setLanguage(next: Language, remember = true) {
  language = next;
  showLanguage();
  try {
    if (remember) localStorage.setItem(KEY, next);
  } catch {}
  for (const listener of listeners) listener();
}

/** Only App needs this. It draws the page again in the new language, so t() works anywhere, but not in constants outside functions. */
export const useLanguage = () => useSyncExternalStore((listener) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}, getLanguage);

/** The text in the language of the learner. {name} is filled from `values`. */
export function t(text: Text, values: Record<string, string | number> = {}): string {
  return (language === "vi" ? vi[text] : text).replace(/\{(\w+)\}/g, (all, name) => String(values[name] ?? all));
}

/** Names that come from the database, such as lessons. One without a translation stays in English. */
export const tName = (name: string) => (language === "vi" && names[name]) || name;

/** What a name means in Vietnamese, for names that stay in English, such as the topics of words. */
export const meaningOf = (name: string): string | undefined => names[name];

/** A day like 2027-01-31, the way people write it. */
export const showDay = (day: string) => new Date(`${day}T00:00`).toLocaleDateString(getLanguage() === "vi" ? "vi-VN" : "en-GB", { day: "numeric", month: "long" });
