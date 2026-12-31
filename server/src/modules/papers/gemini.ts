import { readFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

/** The best one first. Google counts the free requests of a day for each model, so the next one goes on when one is used up. */
const models = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
const usedUpUntil = new Map<string, number>();

/** Sends pages and a question to Gemini. The answer follows the schema. An answer that is not complete is asked again. */
export async function askGemini<T>(pages: { name: string; path: string }[], prompt: string, schema: object, signal: AbortSignal, isComplete: (answer: T) => boolean = () => true): Promise<T> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is missing. Add it to the .env file and restart the server.");
  const parts: object[] = [];
  for (const { name, path } of pages) {
    parts.push({ text: `${name}:` }, { inlineData: { mimeType: "image/jpeg", data: (await readFile(path)).toString("base64") } });
  }
  const body = JSON.stringify({
    contents: [{ parts: [...parts, { text: prompt }] }],
    generationConfig: { responseMimeType: "application/json", responseSchema: schema, maxOutputTokens: 20_000 },
  });

  for (let attempt = 1; ; attempt++) {
    let isBusy = false;
    const model = models.find((name) => (usedUpUntil.get(name) ?? 0) <= Date.now()) ?? models[0];
    let problem = "Gemini did not give a full answer. Check the internet connection, then continue.";
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body,
        signal: AbortSignal.any([signal, AbortSignal.timeout(90_000)]),
      });
      const data = await response.json();
      if (response.ok) {
        const text = data.candidates?.[0]?.content?.parts?.filter((part: { thought?: boolean }) => !part.thought).map((part: { text?: string }) => part.text).join("");
        const answer: T = JSON.parse(text); // a cut-off answer fails here and is asked again
        if (isComplete(answer)) return answer;
        problem = "Gemini left something out. Continue to try again.";
      } else {
        isBusy = true;
        const usedUp = response.status === 429 && dayLimit(data.error?.details);
        if (usedUp) {
          usedUpUntil.set(model, Date.now() + (secondsToWait(data.error.details) || 3600) * 1000);
          if (models.every((name) => (usedUpUntil.get(name) ?? 0) > Date.now())) throw new Error(usedUp, { cause: "final" });
          continue; // at once, with the next model
        }
        if (response.status === 429) problem = "The free Gemini limit is used up. Wait a while, then continue.";
        else if (response.status >= 500) problem = "Gemini is busy right now. Wait a while, then continue.";
        else problem = `Gemini answered ${response.status}: ${data.error?.message ?? ""}`;
        if (response.status < 500 && response.status !== 429) throw new Error(problem, { cause: "final" });
      }
    } catch (error) {
      signal.throwIfAborted();
      if ((error as Error).cause === "final") throw error;
    }
    // A busy Gemini often comes back within minutes, so wait about 10 minutes before the admin has to continue.
    if (attempt >= (isBusy ? 12 : 6)) throw new Error(problem);
    // Now and then Gemini never stops writing. Asking again at once helps, only a busy Gemini needs a pause.
    await wait(isBusy ? Math.min(attempt * 15_000, 60_000) : 1000, undefined, { signal });
  }
}

type Detail = { violations?: { quotaId?: string }[]; retryDelay?: string };
const secondsToWait = (details: Detail[]) => Number.parseFloat(details.find(({ retryDelay }) => retryDelay)?.retryDelay ?? "");

/** What to tell the admin when the free requests of today are gone. Asking again only helps when a new day starts at Google. */
export function dayLimit(details: Detail[] = [], now = Date.now()): string | undefined {
  if (!details.some(({ violations }) => violations?.some(({ quotaId }) => quotaId?.includes("PerDay")))) return;
  const seconds = secondsToWait(details);
  const time = new Date(now + seconds * 1000);
  const when = seconds > 0 ? `after ${time.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "tomorrow";
  return `Today's free Gemini requests are used up. Continue ${when}. What is done is kept.`;
}
