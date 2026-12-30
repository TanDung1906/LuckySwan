import { Router } from "express";
import { getLogs, getOverview } from "./admin.js";
import { changeUser, getUsers } from "./users.js";

/** For admins only. app.ts checks that before these routes. */
export const adminRoutes = Router();

adminRoutes.get("/overview", getOverview);
adminRoutes.get("/logs", getLogs);
adminRoutes.get("/users", getUsers);
adminRoutes.post("/users/:id/:change", changeUser);
