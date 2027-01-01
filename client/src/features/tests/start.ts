import { post } from "../../shared/api";
import { notify } from "../../shared/notify";
import type { Open } from "./types";
import { t } from "../../shared/language";

/** The rules of the exam screen, before it starts. */
const rule = () => t("You stay on this screen until the end. If you leave it or use copy and paste, you get a warning. The third time your test is handed in.");

/** Starts an exam, or goes on with the open one. Returns the page to open. */
export async function start(isOpen: boolean) {
  const { data } = await post<Open>("/api/tests/start", {});
  if (data?.id) {
    notify(isOpen ? t("Welcome back. You go on where you stopped.") : t("The test has started. Good luck!"));
    return `/tests/${data.id}`;
  }
  notify(t("We could not open the test. Refresh the page and try again."), "error");
}

export const startQuestion = (open: Open | null) => {
  if (!open) return { title: t("Start the test?"), text: `${t("It takes 2 hours, like the real one. The sound starts right away.")} ${rule()}`, action: t("Start the exam") };
  return { title: t("Go on with your test?"), text: `${open.section === "listening" ? t("The sound starts right away, where you stopped.") : t("The clock did not stop while you were away.")} ${rule()}`, action: t("Continue") };
};
