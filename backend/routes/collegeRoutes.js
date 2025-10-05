// backend/routes/collegeRoutes.js
import express from "express";
import {
  createCollege,
  getColleges,
  getCollegeById,
  updateCollege,
  deleteCollege,
} from "../controllers/collegeController.js";
import { authMiddleware, requireRole } from "../middleware/authMiddleware.js";
import logger from "../config/logger.js";

const router = express.Router();

// -----------------------------
// PUBLIC ROUTES
// -----------------------------

// GET /api/colleges - Get all colleges with optional filters
router.get("/", getColleges);

// GET /api/colleges/:id - Get single college by ID
router.get("/:id", getCollegeById);

// -----------------------------
// PROTECTED ROUTES (ADMIN ONLY)
// -----------------------------

// POST /api/colleges - Create new college (admin only)
router.post("/", authMiddleware, requireRole(["admin"]), createCollege);

// PUT /api/colleges/:id - Update college by ID (admin only)
router.put("/:id", authMiddleware, requireRole(["admin"]), updateCollege);

// DELETE /api/colleges/:id - Delete college by ID (admin only)
router.delete("/:id", authMiddleware, requireRole(["admin"]), deleteCollege);

export default router;
