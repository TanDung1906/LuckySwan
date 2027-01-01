import { Router } from "express";
import { requireUser } from "../../shared/current-user.js";
import { getNotices, readNotices } from "./notices.js";

export const noticesRoutes = Router();

noticesRoutes.use(requireUser);
noticesRoutes.get("/", getNotices);
noticesRoutes.post("/read", readNotices);
