import { Router } from "express";
import { login } from "./login.js";
import { register } from "./register.js";
import { logout, me } from "./session.js";

export const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.post("/logout", logout);
authRoutes.get("/me", me);
