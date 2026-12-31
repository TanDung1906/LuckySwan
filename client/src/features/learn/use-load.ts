import { useCallback, useEffect, useState } from "react";

/** Loads one address of the API. Status 404 gives `missing`. */
export function useLoad<T>(path: string) {
  const [data, setData] = useState<T>();
  const [state, setState] = useState<"" | "missing" | "error">("");
  const load = useCallback(async () => {
    try {
      const response = await fetch(path);
      if (!response.ok && response.status !== 404) throw new Error(`Status ${response.status}`);
      if (response.ok) setData(await response.json());
      setState(response.ok ? "" : "missing");
    } catch {
      setState("error");
    }
  }, [path]);
  useEffect(() => void load(), [load]);
  return { data, missing: state === "missing", failed: state === "error", reload: load };
}
