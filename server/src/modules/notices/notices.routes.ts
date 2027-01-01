import { Router } from "express";
import { requireUser } from "../../shared/current-user.js";
import { getAnnouncements, removeAnnouncement, sendAnnouncement } from "./announcements.js";
import { getNotices, readNotices } from "./notices.js";

export const noticesRoutes = Router();

noticesRoutes.use(requireUser);
noticesRoutes.get("/", getNotices);
noticesRoutes.post("/read", readNotices);

/** For admins only. app.ts checks that before these routes. */
export const noticesAdminRoutes = Router();

noticesAdminRoutes.get("/notices", getAnnouncements);
noticesAdminRoutes.post("/notices", sendAnnouncement);
noticesAdminRoutes.post("/notices/:id/remove", removeAnnouncement);
