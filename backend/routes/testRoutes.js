// backend/routes/testRoutes.js
import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getQuestions, submitTest, getResults } from "../controllers/testController.js";
import logger from "../config/logger.js";

const router = express.Router();

/**
 * @route   GET /api/tests/questions
 * @desc    Get all test questions (public route)
 */
router.get("/questions", async (req, res) => {
  try {
    const questions = await getQuestions();
    logger.info(`[TEST] Fetched test questions - ${req.method} ${req.originalUrl}`);
    res.json({ sections: questions });
  } catch (err) {
    logger.error(`[TEST] Error fetching questions: ${err.message} - ${req.method} ${req.originalUrl}`);
    res.status(500).json({ message: "Server error fetching questions" });
  }
});

/**
 * @route   POST /api/tests/submit
 * @desc    Submit test results (student only)
 */
router.post("/submit", authMiddleware, async (req, res) => {
  try {
    const userId = req.user._id; // from authMiddleware
    const { answers } = req.body;

    const result = await submitTest(userId, answers);
    logger.info(`[TEST] Test submitted by user ${req.user.email} - ${req.method} ${req.originalUrl}`);
    res.status(201).json(result);
  } catch (err) {
    logger.error(`[TEST] Error submitting test by user ${req.user?.email}: ${err.message} - ${req.method} ${req.originalUrl}`);
    res.status(500).json({ message: "Server error submitting test" });
  }
});

/**
 * @route   GET /api/tests/results/:userId
 * @desc    Get test results for a specific user (student/admin)
 */
router.get("/results/:userId", authMiddleware, async (req, res) => {
  try {
    const { userId } = req.params;
    const results = await getResults(userId);
    logger.info(`[TEST] Fetched test results for user ${userId} by ${req.user.email} - ${req.method} ${req.originalUrl}`);
    res.json(results);
  } catch (err) {
    logger.error(`[TEST] Error fetching results for user ${req.params.userId}: ${err.message} - ${req.method} ${req.originalUrl}`);
    res.status(500).json({ message: "Server error fetching results" });
  }
});

export default router;
