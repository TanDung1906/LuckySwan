import { useId } from "react";

const length = 6;

type Props = { value: string; onChange: (code: string) => void; error?: string };

/** Looks like six boxes, but is one invisible input on top, so paste and phone autofill work. */
export function CodeField({ value, onChange, error }: Props) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>Code</label>
      <div className="code">
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/\D/g, "").slice(0, length))}
          // The boxes show no cursor, so keep typing at the end.
          onSelect={({ currentTarget: input }) => {
            if (input.selectionStart === input.selectionEnd) input.setSelectionRange(length, length);
          }}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern={`[0-9]{${length}}`}
          title={`${length} digits`}
          required
          autoFocus
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-note`}
        />
        {Array.from({ length }, (_, index) => (
          <span key={index} className={index === Math.min(value.length, length - 1) ? "next" : ""} aria-hidden="true">
            {value[index]}
          </span>
        ))}
      </div>
      <p id={`${id}-note`} className="error" aria-live="polite">{error}</p>
    </div>
  );
}
