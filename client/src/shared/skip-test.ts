import { post } from "./api";
import type { Question } from "./components/use-ask";
import { t } from "./language";
import { notify } from "./notify";

/** Opens Learn at the first lesson, without a test. True when the learner agrees and it is saved. */
export async function skipTest(ask: (question: Question) => Promise<boolean>) {
  if (!(await ask({ title: t("Start from the beginning?"), text: t("You begin with the first lesson for beginners. Higher levels open when you finish a level or take a test."), action: t("Start") }))) return false;
  const { status } = await post("/api/tests/skip", {});
  if (status !== 204) {
    notify(t("We could not save this. Try again."), "error");
    return false;
  }
  notify(t("Learn and Words are open. You can take a test at any time."));
  return true;
}
