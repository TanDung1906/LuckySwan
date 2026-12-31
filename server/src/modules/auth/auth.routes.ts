import { Router } from "express";
import { requireUser } from "../../shared/current-user.js";
import { saveLanguage } from "./language.js";
import { login } from "./login.js";
import { register } from "./register.js";
import { forgotPassword, resetPassword } from "./reset-password.js";
import { logout, me } from "./session.js";
import { resendCode, verifyEmail } from "./verify-email.js";

export const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/verify-email", verifyEmail);
authRoutes.post("/resend-code", resendCode);
authRoutes.post("/login", login);
authRoutes.post("/forgot-password", forgotPassword);
authRoutes.post("/reset-password", resetPassword);
authRoutes.post("/logout", logout);
authRoutes.get("/me", me);
authRoutes.post("/language", requireUser, saveLanguage);
