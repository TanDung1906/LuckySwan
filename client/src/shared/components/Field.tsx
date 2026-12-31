import { type ComponentProps, useId, useState } from "react";
import { t } from "../language";

type Props = ComponentProps<"input"> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Field({ label, hint, error, type, ...input }: Props) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className="field">
        <input
          {...input}
          type={isPassword && visible ? "text" : type}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-note`}
        />
        {isPassword && (
          <button
            type="button"
            className="eye"
            aria-label={visible ? t("Hide password") : t("Show password")}
            onClick={() => setVisible(!visible)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 12C5 7 8.5 5 12 5C15.5 5 19 7 22 12C19 17 15.5 19 12 19C8.5 19 5 17 2 12Z" />
              <circle cx="12" cy="12" r="3.2" />
              {!visible && <path d="M4 20L20 4" />}
            </svg>
          </button>
        )}
      </div>
      <p id={`${id}-note`} className={error ? "error" : "soft"} aria-live="polite">
        {error ?? hint}
      </p>
    </div>
  );
}
