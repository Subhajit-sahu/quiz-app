import express from "express";
import { createQuiz, getQuizzes, getQuiz } from "../controllers/quizController.js";

const router = express.Router();

router.post("/", createQuiz);
router.get("/", getQuizzes);
router.get("/:id", getQuiz);

export default router;
