import { useEffect, useState } from "react";

/** Searches a moment after the last key, not on every key. */
export function SearchBox({ label, placeholder, onSearch }: { label: string; placeholder?: string; onSearch: (text: string) => void }) {
  const [text, setText] = useState<string>();
  useEffect(() => {
    if (text === undefined) return;
    const timer = setTimeout(() => onSearch(text.trim()), 300);
    return () => clearTimeout(timer);
    // onSearch is new on every render, only the text should start the timer.
  }, [text]);

  return (
    <label>
      {label}
      <input type="search" placeholder={placeholder} value={text ?? ""} maxLength={100} onChange={(event) => setText(event.target.value)} />
    </label>
  );
}
