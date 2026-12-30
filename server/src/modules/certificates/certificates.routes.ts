import { Router } from "express";
import { requireUser } from "../../shared/current-user.js";
import { chooseCertificate, listCertificates, markAsked } from "./certificates.js";

export const certificatesRoutes = Router();

certificatesRoutes.use(requireUser);
certificatesRoutes.get("/", listCertificates);
certificatesRoutes.post("/current", chooseCertificate);
certificatesRoutes.post("/asked", markAsked);
