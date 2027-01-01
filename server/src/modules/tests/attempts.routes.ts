import { Router } from "express";
import { requireUser } from "../../shared/current-user.js";
import { answerQuestion, closeAttempt, finishAttempt, getAttempt, getTests, openAttempt, savePosition, sendMedia, skipTest, startExam, warnAttempt } from "./attempts.js";
import { answerCheck, finishCheck, sendCheckMedia, startCheck } from "./level.js";

export const testsRoutes = Router();

testsRoutes.use(requireUser);
testsRoutes.get("/", getTests);
testsRoutes.post("/start", startExam);
testsRoutes.post("/skip", skipTest);
testsRoutes.post("/level/start", startCheck);
testsRoutes.post("/level/:id/answer", answerCheck);
testsRoutes.post("/level/:id/finish", finishCheck);
testsRoutes.get("/level/:id/audio/:number", sendCheckMedia("audio"));
testsRoutes.get("/level/:id/picture/:number", sendCheckMedia("image"));
testsRoutes.get("/attempts/:id", getAttempt);
testsRoutes.get("/attempts/:id/audio/:number", sendMedia("audio"));
testsRoutes.get("/attempts/:id/picture/:number", sendMedia("image"));
testsRoutes.post("/attempts/:id/open", openAttempt);
testsRoutes.post("/attempts/:id/close", closeAttempt);
testsRoutes.post("/attempts/:id/answer", answerQuestion);
testsRoutes.post("/attempts/:id/position", savePosition);
testsRoutes.post("/attempts/:id/warn", warnAttempt);
testsRoutes.post("/attempts/:id/finish", finishAttempt);
