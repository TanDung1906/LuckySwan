/** The server no longer knows this person. use-signed-in.ts hears it and opens the sign-in page. */
export const tellSignedOut = () => window.dispatchEvent(new Event("signed-out"));

type Reply<T> = { status: number; data?: T };

/** Sends JSON. Status is 0 when the server cannot be reached. */
export async function post<T>(path: string, body: unknown): Promise<Reply<T>> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (response.status === 401 && !path.startsWith("/api/auth/")) {
      tellSignedOut();
      return new Promise(() => {}); // the page goes away, so it must not show its own error on top
    }
    return { status: response.status, data: await response.json().catch(() => undefined) };
  } catch {
    return { status: 0 };
  }
}
