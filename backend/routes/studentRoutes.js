import express from "express";
import {
  registerStudent,
  loginStudent,
  getStudentProfile,
} from "../controllers/studentController.js";
import { authMiddleware, requireRole } from "../middleware/authMiddleware.js";
import Application from "../models/Applications.js";

const router = express.Router();

// @route   POST /api/students/register
// @desc    Register a new student
router.post("/register", registerStudent);

// @route   POST /api/students/login
// @desc    Login student
router.post("/login", loginStudent);

// @route   GET /api/students/profile
// @desc    Get student profile (Protected)
// @access  Private (only students can access)
router.get("/profile", authMiddleware, requireRole(["student"]), getStudentProfile);

// =======================
// Apply / Withdraw Routes
// =======================

// @route   POST /api/students/applications
// @desc    Apply to a college
// @access  Private (students only)
router.post(
  "/applications",
  authMiddleware,
  requireRole(["student"]),
  async (req, res) => {
    try {
      const { collegeId } = req.body;
      const userId = req.user._id; // Get logged-in student's ID from token

      const existingApplication = await Application.findOne({ userId, collegeId });
      if (existingApplication) {
        return res.status(400).json({ message: "Already applied to this college" });
      }

      const application = await Application.create({ userId, collegeId });
      res.json(application);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// @route   DELETE /api/students/applications/:id
// @desc    Withdraw an application
// @access  Private (students only)
router.delete(
  "/applications/:id",
  authMiddleware,
  requireRole(["student"]),
  async (req, res) => {
    try {
      const application = await Application.findById(req.params.id);
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }

      // Ensure the logged-in student owns this application
      if (application.userId.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Not authorized to withdraw this application" });
      }

      await application.deleteOne();
      res.json({ message: "Application withdrawn" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

export default router;
