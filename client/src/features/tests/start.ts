import { post } from "../../shared/api";

/** Starts practice of one part, or an exam without a part. Work that is still open goes on. Returns the page to open. */
export async function start(testId: number, part: string | null) {
  const { data } = await post<{ id?: string }>(`/api/tests/${testId}/start`, { part });
  return data?.id && `/tests/${data.id}`;
}

export const startFailed = "We could not open this test. Refresh the page and try again.";

export const examQuestion = (section: "listening" | "reading") => ({
  title: section === "listening" ? "Start the Listening exam?" : "Start the Reading exam?",
  text: section === "listening"
    ? "100 questions, about 45 minutes. Each sound plays once and does not wait. You see the answers at the end."
    : "100 questions in 75 minutes. The clock does not stop, even when you close the page. You see the answers at the end.",
  action: "Start",
});
