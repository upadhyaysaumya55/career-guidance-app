// backend/controllers/applicationController.js
import Application from "../models/Applications.js";
import College from "../models/College.js";
import logger from "../config/logger.js";
import calculateEligibility from "../utils/calculateEligibility.js";

// Apply to a college
export const applyToCollege = async (req, res) => {
  try {
    const { course } = req.body;
    const collegeId = req.params.collegeId;
    const user = req.user; // from authMiddleware

    const college = await College.findById(collegeId);
    if (!college) return res.status(404).json({ message: "College not found" });

    // Check eligibility
    const studentProfile = {
      cgpa: user.details?.cgpa,
      entranceExam: user.details?.entranceExam,
      locationChoice: user.details?.locationChoice,
    };

    const { eligible } = calculateEligibility(studentProfile, college);
    if (!eligible) return res.status(400).json({ message: "Not eligible for this college" });

    // Check if already applied
    const existing = await Application.findOne({ userId: user._id, collegeId });
    if (existing) return res.status(400).json({ message: "Already applied to this college" });

    const app = await Application.create({
      userId: user._id,
      collegeId,
      course,
    });

    logger.info("Application submitted", { userId: user._id, collegeId, applicationId: app._id });
    res.status(201).json(app);
  } catch (err) {
    logger.error("Apply college error", { message: err.message });
    res.status(500).json({ message: "Server error applying to college" });
  }
};

// Get all applications for logged-in user
export const getApplicationsForUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const apps = await Application.find({ userId }).populate("collegeId", "name country city ranking fees scholarships placementRate");
    res.json(apps);
    logger.info(`[APPLICATION] Fetched applications for user ${req.user.email}`);
  } catch (err) {
    logger.error("Get applications error", { message: err.message });
    res.status(500).json({ message: "Server error fetching applications" });
  }
};

// Withdraw an application
export const withdrawApplication = async (req, res) => {
  try {
    const userId = req.user._id;
    const { applicationId } = req.params;

    const app = await Application.findOne({ _id: applicationId, userId });
    if (!app) return res.status(404).json({ message: "Application not found" });

    await app.remove();
    logger.info("Application withdrawn", { userId, applicationId });
    res.json({ message: "Application withdrawn successfully" });
  } catch (err) {
    logger.error("Withdraw application error", { message: err.message });
    res.status(500).json({ message: "Server error withdrawing application" });
  }
};

// Optional: delete application (admin only)
export const deleteApplication = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const app = await Application.findById(applicationId);
    if (!app) return res.status(404).json({ message: "Application not found" });

    await app.remove();
    logger.info("Application deleted", { applicationId });
    res.json({ message: "Application deleted successfully" });
  } catch (err) {
    logger.error("Delete application error", { message: err.message });
    res.status(500).json({ message: "Server error deleting application" });
  }
};
