type Reply<T> = { status: number; data?: T };

/** Sends JSON. Status is 0 when the server cannot be reached. */
export async function post<T>(path: string, body: unknown): Promise<Reply<T>> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return { status: response.status, data: await response.json().catch(() => undefined) };
  } catch {
    return { status: 0 };
  }
}
