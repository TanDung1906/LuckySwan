import { type ComponentProps, useId } from "react";

type Props = ComponentProps<"input"> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Field({ label, hint, error, ...input }: Props) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        {...input}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-note`}
      />
      <p id={`${id}-note`} className={error ? "error" : "soft"} aria-live="polite">
        {error ?? hint}
      </p>
    </div>
  );
}
