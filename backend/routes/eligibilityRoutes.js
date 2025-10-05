// routes/eligibilityRoutes.js
import express from "express";
import calculateEligibility from "../utils/calculateEligibility.js";

const router = express.Router();

// Course-specific eligibility criteria
const courseEligibility = {
  "B.Tech": { minCGPA: 7, minExamScore: 60 },
  "MBA": { minCGPA: 6.5, minExamScore: 65 },
  "MCA": { minCGPA: 6, minExamScore: 55 },
  "B.Sc": { minCGPA: 6, minExamScore: 50 },
};

/**
 * POST /api/eligibility/check
 * Body: { cgpa: Number, entranceExam: Number, course: String }
 * Response: { eligible: Boolean, score: Number, message: String }
 */
router.post("/check", (req, res) => {
  try {
    const { cgpa, entranceExam, course } = req.body;

    // Validate inputs
    if (cgpa === undefined || entranceExam === undefined || !course) {
      return res
        .status(400)
        .json({ eligible: false, message: "Please provide CGPA, Exam Score, and Course." });
    }

    // Check course eligibility
    const eligibility = courseEligibility[course];
    if (!eligibility) {
      return res
        .status(404)
        .json({ eligible: false, message: "Selected course not found." });
    }

    // Calculate eligibility using utility function
    const student = { cgpa: Number(cgpa), entranceExam: Number(entranceExam) };
    const { eligible, score } = calculateEligibility(student, eligibility);

    return res.json({
      eligible,
      score,
      message: eligible
        ? `✅ You are eligible for ${course}!`
        : `❌ Not eligible for ${course}.`,
    });
  } catch (error) {
    console.error("Eligibility API Error:", error);
    return res.status(500).json({ eligible: false, message: "Server error" });
  }
});

export default router;
