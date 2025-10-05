// backend/controllers/collegeController.js
import College from "../models/College.js";
import logger from "../config/logger.js";

/**
 * Create a new college (admin only)
 */
export const createCollege = async (req, res) => {
  try {
    const { name, location, eligibility } = req.body;

    // Basic validation
    if (!name || !location || !eligibility?.minCGPA || !eligibility?.minExamScore) {
      return res.status(400).json({ message: "Name, location, and eligibility (minCGPA & minExamScore) are required" });
    }

    const college = new College({ name, location, eligibility });
    await college.save();

    logger.info(`[COLLEGE] College created: ${college._id} by user ${req.user?.id}`);
    res.status(201).json({
      message: "College created successfully",
      college,
    });
  } catch (err) {
    logger.error(`[COLLEGE] Create college error: ${err.message}`, { route: req.originalUrl });
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Get all colleges with optional filters
 */
export const getColleges = async (req, res) => {
  try {
    const { country, maxFee, minPlacement, scholarships } = req.query;
    const query = {};

    if (country) query.country = country;
    if (maxFee) query["fees.tuition"] = { $lte: Number(maxFee) };
    if (minPlacement) query.placementRate = { $gte: Number(minPlacement) };
    if (scholarships === "true") query.scholarships = { $exists: true, $not: { $size: 0 } };

    const colleges = await College.find(query);
    logger.info(`[COLLEGE] Fetched ${colleges.length} colleges`);
    res.json(colleges);
  } catch (err) {
    logger.error(`[COLLEGE] Get colleges error: ${err.message}`, { route: req.originalUrl });
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Get college by ID
 */
export const getCollegeById = async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });

    logger.info(`[COLLEGE] Fetched college: ${college._id}`);
    res.json(college);
  } catch (err) {
    logger.error(`[COLLEGE] Get college by ID error: ${err.message}`, { route: req.originalUrl });
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Update college by ID (admin only)
 */
export const updateCollege = async (req, res) => {
  try {
    const { name, location, eligibility } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (location) updateData.location = location;
    if (eligibility) updateData.eligibility = eligibility;

    const updated = await College.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) return res.status(404).json({ message: "College not found" });

    logger.info(`[COLLEGE] College updated: ${updated._id} by user ${req.user?.id}`);
    res.json({
      message: "College updated successfully",
      college: updated,
    });
  } catch (err) {
    logger.error(`[COLLEGE] Update college error: ${err.message}`, { route: req.originalUrl });
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Delete college by ID (admin only)
 */
export const deleteCollege = async (req, res) => {
  try {
    const deleted = await College.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "College not found" });

    logger.info(`[COLLEGE] College deleted: ${deleted._id} by user ${req.user?.id}`);
    res.json({ message: "College deleted successfully" });
  } catch (err) {
    logger.error(`[COLLEGE] Delete college error: ${err.message}`, { route: req.originalUrl });
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
