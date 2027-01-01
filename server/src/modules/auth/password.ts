import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { hash, verify } from "@node-rs/argon2";

// Argon2id with 46 MB and 2 rounds. OWASP asks for at least 1 round with this much memory.
const strength = { memoryCost: 46 * 1024, timeCost: 2, parallelism: 1 };

/** Returns "$argon2id$...", which also holds the salt and the strength. */
export const hashPassword = (password: string) => hash(password, strength);

/** Passwords from before 2027 are saved as "salt:hash", made with scrypt. They change to the new kind at the next sign-in. */
export const isOldHash = (saved: string) => !saved.startsWith("$argon2id$");

const scryptAsync = promisify<string, Buffer, number, { N: number; r: number; p: number }, Buffer>(scrypt);

/** The hash of a password that nobody has. */
export const hashOfNobody = () => hashPassword(randomBytes(16).toString("hex"));
const nobody = hashOfNobody();

/** Without a saved password it checks one that nobody has, so the time of the answer does not tell which emails have an account. */
export async function verifyPassword(password: string, saved: string | null | undefined): Promise<boolean> {
  if (!saved) return verify(await nobody, password);
  if (!isOldHash(saved)) return verify(saved, password);
  const [salt, old] = saved.split(":").map((part) => Buffer.from(part, "hex"));
  return timingSafeEqual(await scryptAsync(password, salt, 64, { N: 16384, r: 8, p: 5 }), old);
}
