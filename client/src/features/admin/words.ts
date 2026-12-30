export type PaperState = "waiting" | "working" | "stopped" | "failed" | "review" | "published";

export function stateWords(state: PaperState, problems: number): string {
  if (state === "review") return problems ? `${problems} ${problems === 1 ? "question" : "questions"} to check` : "Ready to publish";
  return { waiting: "No questions yet", working: "Making questions", stopped: "Stopped", failed: "Something went wrong", published: "Published" }[state];
}

export function formatTime(time: string): string {
  const date = new Date(time);
  const year = date.getFullYear() === new Date().getFullYear() ? undefined : "numeric";
  return date.toLocaleString("en-GB", { day: "numeric", month: "short", year, hour: "2-digit", minute: "2-digit" });
}
