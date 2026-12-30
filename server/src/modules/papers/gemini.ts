import { readFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

const model = "gemini-3.5-flash-lite";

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
    generationConfig: { responseMimeType: "application/json", responseSchema: schema, maxOutputTokens: 60_000 },
  });

  for (let attempt = 1; ; attempt++) {
    let problem = "Gemini did not give a full answer. Check the internet connection, then continue.";
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body,
        signal: AbortSignal.any([signal, AbortSignal.timeout(180_000)]),
      });
      const data = await response.json();
      if (response.ok) {
        const text = data.candidates?.[0]?.content?.parts?.filter((part: { thought?: boolean }) => !part.thought).map((part: { text?: string }) => part.text).join("");
        const answer: T = JSON.parse(text); // a cut-off answer fails here and is asked again
        if (isComplete(answer)) return answer;
        problem = "Gemini left something out. Continue to try again.";
      } else {
        if (response.status === 429) problem = "The free Gemini limit is used up. Wait a while, then continue.";
        else if (response.status >= 500) problem = "Gemini is busy right now. Wait a while, then continue.";
        else problem = `Gemini answered ${response.status}: ${data.error?.message ?? ""}`;
        if (response.status < 500 && response.status !== 429) throw new Error(problem, { cause: "final" });
      }
    } catch (error) {
      signal.throwIfAborted();
      if ((error as Error).cause === "final") throw error;
    }
    if (attempt === 6) throw new Error(problem);
    await wait(attempt * 15_000, undefined, { signal });
  }
}
