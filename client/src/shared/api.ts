type Reply = { status: number; field?: string };

/** Sends JSON. Status is 0 when the server cannot be reached; field names the input that was refused. */
export async function post(path: string, body: unknown): Promise<Reply> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => null);
    return { status: response.status, field: data?.field };
  } catch {
    return { status: 0 };
  }
}
