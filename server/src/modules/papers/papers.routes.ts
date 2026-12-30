import { Router } from "express";
import { addBook, continueBook, getJob, getPapers, getTest, receiveFile, removeBook, setPublished, startTest, stop } from "./papers.js";
import { findQuestions, getQuestion, saveQuestion, sendKey, sendScan } from "./questions.js";

/** For admins only. app.ts checks that before these routes. */
export const papersRoutes = Router();

papersRoutes.get("/papers", getPapers);
papersRoutes.get("/job", getJob);
papersRoutes.post("/books", addBook);
papersRoutes.put("/books/:id/files/:role", receiveFile);
papersRoutes.post("/books/:id/continue", continueBook);
papersRoutes.post("/books/:id/remove", removeBook);
papersRoutes.post("/books/:id/stop", stop("books"));
papersRoutes.get("/tests/:id", getTest);
papersRoutes.post("/tests/:id/read", startTest);
papersRoutes.post("/tests/:id/stop", stop("tests"));
papersRoutes.post("/tests/:id/publish", setPublished(true));
papersRoutes.post("/tests/:id/take-back", setPublished(false));
papersRoutes.get("/questions", findQuestions);
papersRoutes.get("/questions/:id", getQuestion);
papersRoutes.post("/questions/:id", saveQuestion);
papersRoutes.get("/questions/:id/scans/:index", sendScan);
papersRoutes.get("/questions/:id/key", sendKey);
