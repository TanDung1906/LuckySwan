import pg from "pg";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing. Check your .env file.");

export const db = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
});

// Without this listener, a lost idle connection would crash the server.
db.on("error", (error) => console.error("Database connection lost:", error.message));
