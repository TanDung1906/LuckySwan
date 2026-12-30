import express from "express";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { certificatesRoutes } from "./modules/certificates/certificates.routes.js";
import { healthRoutes } from "./modules/health/health.routes.js";
import { placementRoutes } from "./modules/tests/placement.routes.js";

export const app = express();

app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/certificates", certificatesRoutes);
app.use("/api/placement-test", placementRoutes);
