import { t, type Text } from "../../shared/language";

/** What to tell the user when a field is wrong. The server checks the same things again. */
export const messages: Record<string, Text> = {
  name: "Enter your name, up to 100 letters.",
  email: "Enter a valid email, like name@example.com.",
  phone: "Use 10 digits, starting with 0.",
  password: "Use at least 8 characters.",
};

export const rules = {
  name: (value: string) => (value.trim() && value.length <= 100 ? undefined : t(messages.name)),
  email: (value: string) => (/^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(value.trim()) ? undefined : t(messages.email)),
  phone: (value: string) => (/^(0\d{9})?$/.test(value.replace(/[\s.-]/g, "")) ? undefined : t(messages.phone)),
  password: (value: string) => (value.length >= 8 ? undefined : t(messages.password)),
};

export function passwordAgain(value: string, values: Record<string, string>) {
  if (!value) return t("Enter your password again.");
  return value === values.password ? undefined : t("The two passwords do not match.");
}
