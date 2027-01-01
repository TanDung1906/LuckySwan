import { useCallback, useEffect, useRef, useState } from "react";
import { tellSignedOut } from "../../shared/api";

/** Loads JSON for an admin page. With "every" (milliseconds) it loads again and again. */
export function useData<T>(path: string, every?: (data: T) => number | undefined) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const latest = useRef(0);

  const load = useCallback(async () => {
    const request = ++latest.current;
    try {
      const response = await fetch(path);
      if (response.status === 401) return void tellSignedOut();
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const next = await response.json();
      if (request !== latest.current) return; // a newer request is on its way
      setData(next);
      setError("");
    } catch {
      if (request === latest.current) setError("We could not load this page. Refresh to try again.");
    }
  }, [path]);

  useEffect(() => void load(), [load]);

  const wait = data && every?.(data);
  useEffect(() => {
    if (!wait) return;
    const timer = setInterval(load, wait);
    return () => clearInterval(timer);
  }, [wait, load]);

  return { data, error, load };
}
