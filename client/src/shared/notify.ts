import { post } from "./api";
import { t } from "./language";

export type Notice = { id: number; text: string; kind: "done" | "error" };

let notices: Notice[] = [];
let lastId = 0;
const listeners = new Set<() => void>();

function change(next: Notice[]) {
  notices = next;
  for (const listener of listeners) listener();
}

export const getNotices = () => notices;
export function onNotices(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
export const closeNotice = (id: number) => change(notices.filter((notice) => notice.id !== id));

/** Says in the corner of the page what just happened. It goes away by itself, an error stays longer. */
export function notify(text: string, kind: Notice["kind"] = "done") {
  const id = ++lastId;
  // The same news twice shows once, and never more than three lie over the page.
  change([...notices.filter((notice) => notice.text !== text), { id, text, kind }].slice(-3));
  setTimeout(() => closeNotice(id), kind === "error" ? 10_000 : 5000);
}

/** Sends an action that answers 204, then says how it went. Returns true when it worked. */
export async function act(path: string, body: unknown, done: string): Promise<boolean> {
  const { status, data } = await post<{ error?: string }>(path, body);
  if (status === 204) notify(done);
  else notify(data?.error ?? t("We could not do that. Try again in a moment."), "error");
  return status === 204;
}
