import { Router } from "express";
import { requireUser } from "../../shared/current-user.js";
import { getPlacement, saveAnswer, sendFile, startPlacement, startReading, submitPlacement } from "./placement.js";

export const placementRoutes = Router();

placementRoutes.use(requireUser);
placementRoutes.get("/", getPlacement);
placementRoutes.get("/files/:file", sendFile);
placementRoutes.post("/start", startPlacement);
placementRoutes.post("/answer", saveAnswer);
placementRoutes.post("/reading", startReading);
placementRoutes.post("/submit", submitPlacement);
