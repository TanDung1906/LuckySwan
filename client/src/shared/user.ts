export type Accent = "us" | "uk";

import type { Language } from "./language";

/** The signed-in user. AppLayout loads it and gives it to its pages. */
export type User = { name: string; role: "user" | "admin"; certificate: string | null; askedCertificate: boolean; testDone: boolean; canLearn: boolean; accent: Accent; language: Language | null };
export type UserContext = { user: User; setUser: (user: User) => void };
