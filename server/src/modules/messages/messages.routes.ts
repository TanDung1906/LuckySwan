import { Router } from "express";
import { changeMessage, getMessages, sendMessage } from "./messages.js";

export const contactRoutes = Router();
contactRoutes.post("/", sendMessage);

/** For admins only. app.ts checks that before these routes. */
export const messagesRoutes = Router();
messagesRoutes.get("/messages", getMessages);
messagesRoutes.post("/messages/:id/:change", changeMessage);
