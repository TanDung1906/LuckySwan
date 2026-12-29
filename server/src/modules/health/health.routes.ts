import { Router } from "express";
import { db } from "../../database/pool.js";

export const healthRoutes = Router();

healthRoutes.get("/", async (_req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ database: "connected" });
  } catch (error) {
    console.error("Health check failed:", error);
    res.status(503).json({ database: "disconnected" });
  }
});
