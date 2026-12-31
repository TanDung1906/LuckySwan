import { Router } from "express";
import { requireTest, requireUser } from "../../shared/current-user.js";
import { answerPractice, finishPractice, getLesson, getLessons, sendMedia, startPractice } from "./lessons.js";
import { countLessons, getLessonQuestions, saveLessonQuestion, setHidden } from "./manage.js";
import { finishReview, getToday, startReview } from "./today.js";
import { answerWord, getTopic, getWords, saveAccent, sendSound } from "./words.js";

export const lessonsRoutes = Router();

lessonsRoutes.use(requireUser, requireTest);
lessonsRoutes.get("/", getLessons);
lessonsRoutes.get("/:id", getLesson);
lessonsRoutes.post("/:id/start", startPractice);
lessonsRoutes.post("/:id/answer", answerPractice);
lessonsRoutes.post("/:id/finish", finishPractice);
lessonsRoutes.get("/:id/audio/:passageId", sendMedia("audio"));
lessonsRoutes.get("/:id/picture/:passageId", sendMedia("image"));

export const wordsRoutes = Router();

wordsRoutes.use(requireUser, requireTest);
wordsRoutes.get("/", getWords);
wordsRoutes.get("/topics/:number", getTopic);
wordsRoutes.post("/answer", answerWord);
wordsRoutes.post("/accent", saveAccent);
wordsRoutes.get("/:id/:part/:accent", sendSound);

export const todayRoutes = Router();

todayRoutes.use(requireUser, requireTest);
todayRoutes.get("/", getToday);
todayRoutes.post("/review", startReview);
todayRoutes.post("/review/finish", finishReview);

/** For admins only. app.ts checks that before these routes. */
export const lessonsAdminRoutes = Router();

lessonsAdminRoutes.get("/lessons", countLessons);
lessonsAdminRoutes.get("/lessons/:id", getLessonQuestions);
lessonsAdminRoutes.post("/lesson-questions/:id", saveLessonQuestion);
lessonsAdminRoutes.post("/lesson-questions/:id/hide", setHidden(true));
lessonsAdminRoutes.post("/lesson-questions/:id/show", setHidden(false));
