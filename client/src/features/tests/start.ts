import { post } from "../../shared/api";
import { notify } from "../../shared/notify";

/** Starts practice of one part, or an exam without a part. Work that is still open goes on. Returns the page to open. */
export async function start(testId: number, part: string | null, isOpen = false) {
  const { data } = await post<{ id?: string }>(`/api/tests/${testId}/start`, { part });
  if (data?.id) {
    notify(isOpen ? "Welcome back. You go on where you stopped." : part ? `${part} is open. Every answer is saved at once.` : "The exam has started. Good luck!");
    return `/tests/${data.id}`;
  }
  notify("We could not open this test. Refresh the page and try again.", "error");
}

export const goOnQuestion = (section: "listening" | "reading") => ({
  title: "Go on with your exam?",
  text: section === "listening" ? "The sound starts right away, where you stopped." : "The clock did not stop while you were away.",
  action: "Go on",
});

export const examQuestion = (section: "listening" | "reading") => ({
  title: section === "listening" ? "Start the Listening exam?" : "Start the Reading exam?",
  text: section === "listening"
    ? "100 questions, about 45 minutes. Each sound plays once and does not wait. You see the answers at the end."
    : "100 questions in 75 minutes. The clock does not stop, even when you close the page. You see the answers at the end.",
  action: "Start",
});
