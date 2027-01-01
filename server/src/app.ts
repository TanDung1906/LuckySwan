import compression from "compression";
import express, { type NextFunction, type Request, type Response } from "express";
import { adminRoutes } from "./modules/admin/admin.routes.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { certificatesRoutes } from "./modules/certificates/certificates.routes.js";
import { healthRoutes } from "./modules/health/health.routes.js";
import { lessonsAdminRoutes, lessonsRoutes, quizzesRoutes, todayRoutes, wordsRoutes } from "./modules/lessons/lessons.routes.js";
import { contactRoutes, messagesRoutes } from "./modules/messages/messages.routes.js";
import { noticesAdminRoutes, noticesRoutes } from "./modules/notices/notices.routes.js";
import { papersRoutes } from "./modules/papers/papers.routes.js";
import { testsRoutes } from "./modules/tests/attempts.routes.js";
import { requireAdmin, requireUser } from "./shared/current-user.js";
import { log } from "./shared/log.js";

export const app = express();

// The server only listens on this computer, so the real address of a visitor comes from the web server in front of it.
// shortcut: trusts a web server on the same computer only, change this when it runs on another one
app.set("trust proxy", "loopback");

app.disable("x-powered-by");
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    // A reply is data or a picture, never a page that may run something.
    "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'",
  });
  next();
});
app.use(compression()); // only text, sound and pictures are small already
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/certificates", certificatesRoutes);
app.use("/api/tests", testsRoutes);
app.use("/api/lessons", lessonsRoutes);
app.use("/api/quizzes", quizzesRoutes);
app.use("/api/words", wordsRoutes);
app.use("/api/today", todayRoutes);
app.use("/api/notices", noticesRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin", requireUser, requireAdmin, adminRoutes, messagesRoutes, noticesAdminRoutes, papersRoutes, lessonsAdminRoutes);

app.use("/api", (_req: Request, res: Response) => void res.status(404).json({ error: "Not found" }));

// Express calls this when a route fails. The browser gets no details, the Logs page does.
app.use(async (error: Error & { status?: number }, req: Request, res: Response, next: NextFunction) => {
  const status = error.status && error.status < 500 ? error.status : 500;
  if (status === 500) {
    console.error(error);
    await log(res.locals.userId ?? null, "Server error", `${req.method} ${req.path}: ${error.message}`, "error");
  }
  if (res.headersSent) return next(error);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read this request" });
});
