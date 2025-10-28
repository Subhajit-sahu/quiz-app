import express from "express";
import { addHistory, getHistory } from "../controllers/historyController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addHistory);
router.get("/", protect, getHistory);

export default router;
