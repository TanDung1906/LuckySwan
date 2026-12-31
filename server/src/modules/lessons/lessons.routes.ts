import { Router } from "express";
import { requireUser } from "../../shared/current-user.js";
import { answerPractice, finishPractice, getLesson, getLessons, sendMedia, startPractice } from "./lessons.js";
import { answerWord, getWords } from "./words.js";

export const lessonsRoutes = Router();

lessonsRoutes.use(requireUser);
lessonsRoutes.get("/", getLessons);
lessonsRoutes.get("/:id", getLesson);
lessonsRoutes.post("/:id/start", startPractice);
lessonsRoutes.post("/:id/answer", answerPractice);
lessonsRoutes.post("/:id/finish", finishPractice);
lessonsRoutes.get("/:id/audio/:passageId", sendMedia("audio"));
lessonsRoutes.get("/:id/picture/:passageId", sendMedia("image"));

export const wordsRoutes = Router();

wordsRoutes.use(requireUser);
wordsRoutes.get("/", getWords);
wordsRoutes.post("/answer", answerWord);
