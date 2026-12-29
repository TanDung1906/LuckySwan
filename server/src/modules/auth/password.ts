import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify<string, Buffer, number, { N: number; r: number; p: number }, Buffer>(scrypt);
const derive = (password: string, salt: Buffer) => scryptAsync(password, salt, 64, { N: 16384, r: 8, p: 5 });

/** Returns "salt:hash". The salt makes equal passwords look different in the database. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await derive(password, salt);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

/** Hashes the password again with the saved salt and compares the two hashes. */
export async function verifyPassword(password: string, saved: string): Promise<boolean> {
  const [salt, hash] = saved.split(":").map((part) => Buffer.from(part, "hex"));
  return timingSafeEqual(await derive(password, salt), hash);
}
