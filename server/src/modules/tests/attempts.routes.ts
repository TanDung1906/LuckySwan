import { Router } from "express";
import { requireUser } from "../../shared/current-user.js";
import { answerQuestion, finishAttempt, getAttempt, getTests, savePosition, sendMedia, startAttempt } from "./attempts.js";

export const testsRoutes = Router();

testsRoutes.use(requireUser);
testsRoutes.get("/", getTests);
testsRoutes.post("/:id/start", startAttempt);
testsRoutes.get("/attempts/:id", getAttempt);
testsRoutes.get("/attempts/:id/audio/:number", sendMedia("audio"));
testsRoutes.get("/attempts/:id/picture/:number", sendMedia("image"));
testsRoutes.post("/attempts/:id/answer", answerQuestion);
testsRoutes.post("/attempts/:id/position", savePosition);
testsRoutes.post("/attempts/:id/finish", finishAttempt);
