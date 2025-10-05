import express from "express";
import { register, login } from "../controllers/authController.js";
import logger from "../config/logger.js";

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user (student)
 * @access  Public
 */
router.post("/register", async (req, res) => {
  try {
    logger.info(`[AUTH] Registration attempt for email: ${req.body.email}`);

    await register(req, res);
  } catch (err) {
    logger.error(
      `[AUTH] Registration error for email: ${req.body.email || "unknown"} - ${err.message}`
    );
    res.status(500).json({ message: "Server error during registration" });
  }
});

/**
 * @route   POST /api/auth/login
 * @desc    Login user (student or admin)
 * @access  Public
 */
router.post("/login", async (req, res) => {
  try {
    logger.info(`[AUTH] Login attempt for email: ${req.body.email}`);

    await login(req, res);
  } catch (err) {
    logger.error(
      `[AUTH] Login error for email: ${req.body.email || "unknown"} - ${err.message}`
    );
    res.status(500).json({ message: "Server error during login" });
  }
});

export default router;
