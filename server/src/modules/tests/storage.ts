import { fileURLToPath } from "node:url";

/** Private files such as test papers. Git ignores this folder. */
export const storage = fileURLToPath(new URL("../../../../storage/", import.meta.url));
