// backend/routes/applicationRoutes.js
import express from "express";
import {
  applyToCollege,
  getApplicationsForUser,
  withdrawApplication,
  deleteApplication
} from "../controllers/applicationController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import logger from "../config/logger.js";

const router = express.Router();

// ✅ Get all applications for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    await getApplicationsForUser(req, res);
    logger.info(`[APPLICATION] Fetched applications for user ${req.user.email}`);
  } catch (err) {
    logger.error(`[APPLICATION] Error fetching applications: ${err.message}`);
    res.status(500).json({ message: "Server error fetching applications" });
  }
});

// ✅ Apply to a college
router.post("/:collegeId/apply", authMiddleware, async (req, res) => {
  try {
    await applyToCollege(req, res);
    logger.info(`[APPLICATION] User ${req.user.email} applied to college ${req.params.collegeId}`);
  } catch (err) {
    logger.error(`[APPLICATION] Error applying to college ${req.params.collegeId}: ${err.message}`);
    res.status(500).json({ message: "Server error applying to college" });
  }
});

// ✅ Withdraw an application
router.delete("/:applicationId", authMiddleware, async (req, res) => {
  try {
    await withdrawApplication(req, res);
    logger.info(`[APPLICATION] User ${req.user.email} withdrew application ${req.params.applicationId}`);
  } catch (err) {
    logger.error(`[APPLICATION] Error withdrawing application ${req.params.applicationId}: ${err.message}`);
    res.status(500).json({ message: "Server error withdrawing application" });
  }
});

// Optional: Delete application (admin only or local deletion)
router.delete("/delete/:applicationId", authMiddleware, async (req, res) => {
  try {
    await deleteApplication(req, res);
    logger.info(`[APPLICATION] User ${req.user.email} deleted application ${req.params.applicationId}`);
  } catch (err) {
    logger.error(`[APPLICATION] Error deleting application ${req.params.applicationId}: ${err.message}`);
    res.status(500).json({ message: "Server error deleting application" });
  }
});

export default router;
