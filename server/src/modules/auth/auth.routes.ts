import { Router } from "express";
import { login } from "./login.js";
import { register } from "./register.js";
import { logout, me } from "./session.js";
import { resendCode, verifyEmail } from "./verify-email.js";

export const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/verify-email", verifyEmail);
authRoutes.post("/resend-code", resendCode);
authRoutes.post("/login", login);
authRoutes.post("/logout", logout);
authRoutes.get("/me", me);
