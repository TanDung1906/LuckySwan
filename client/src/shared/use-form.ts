import { type ChangeEvent, type FormEvent, useState } from "react";

type Values = Record<string, string>;
type Errors = Record<string, string | undefined>;
/** Each rule returns the error to show, or undefined when the value is right. */
type Rules = Record<string, (value: string, values: Values) => string | undefined>;

/** Checks a field from the first key typed in it. Fields nobody touched show errors only after a submit. */
export function useForm(rules: Rules) {
  const names = Object.keys(rules);
  const [values, setValues] = useState<Values>(() => Object.fromEntries(names.map((name) => [name, ""])));
  const [checked, setChecked] = useState<string[]>([]);
  // Errors only the server knows, such as an email that is taken. Editing the field clears them.
  const [serverErrors, setServerErrors] = useState<Errors>({});

  function field(name: string) {
    return {
      name,
      value: values[name],
      error: (checked.includes(name) ? rules[name](values[name], values) : undefined) ?? serverErrors[name],
      onChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setValues({ ...values, [name]: event.target.value });
        if (!checked.includes(name)) setChecked([...checked, name]);
        setServerErrors({ ...serverErrors, [name]: undefined, form: undefined });
      },
    };
  }

  /** Call on submit. Returns false and moves to the first wrong field when something is wrong. */
  function check(event: FormEvent<HTMLFormElement>): boolean {
    event.preventDefault();
    setChecked(names);
    setServerErrors({});
    const wrong = names.find((name) => rules[name](values[name], values));
    if (wrong) (event.currentTarget.elements.namedItem(wrong) as HTMLInputElement).focus();
    return !wrong;
  }

  return { values, field, check, setServerErrors, formError: serverErrors.form };
}
