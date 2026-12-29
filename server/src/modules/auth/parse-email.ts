/** Returns the email in the form we store it, or undefined when it is not one plain address. */
export function parseEmail(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const email = value.trim().toLowerCase();
  // ASCII only, and no comma or brackets, which a mail program could read as a second address.
  const valid = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(email);
  return valid && email.length <= 254 ? email : undefined;
}
