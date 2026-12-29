/** What to tell the user when a field is wrong. The server checks the same things again. */
export const messages: Record<string, string> = {
  name: "Enter your name, up to 100 letters.",
  email: "Enter a valid email, like name@example.com.",
  phone: "Use 10 digits, starting with 0.",
  password: "Use at least 8 characters.",
};

export const rules = {
  name: (value: string) => (value.trim() && value.length <= 100 ? undefined : messages.name),
  email: (value: string) => (/^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(value.trim()) ? undefined : messages.email),
  phone: (value: string) => (/^(0\d{9})?$/.test(value.replace(/[\s.-]/g, "")) ? undefined : messages.phone),
  password: (value: string) => (value.length >= 8 ? undefined : messages.password),
};

export function passwordAgain(value: string, values: Record<string, string>) {
  if (!value) return "Enter your password again.";
  return value === values.password ? undefined : "The two passwords do not match.";
}
