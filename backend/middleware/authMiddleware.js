// backend/middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import logger from "../config/logger.js";

const JWT_SECRET = process.env.JWT_SECRET || "your_super_secret_jwt_key";

/**
 * Middleware to verify JWT token and attach user to request.
 */
export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;

    if (!token) {
      logger.warn(`[AUTH] No token provided - ${req.method} ${req.originalUrl}`);
      return res.status(401).json({ message: "No token provided" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      logger.warn(`[AUTH] Invalid or expired token - ${req.method} ${req.originalUrl} - ${err.message}`);
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      logger.warn(`[AUTH] Token user not found - ${req.method} ${req.originalUrl}`);
      return res.status(401).json({ message: "User not found for token" });
    }

    req.user = user;
    logger.info(`[AUTH] User verified: ${user.email} - ${req.method} ${req.originalUrl}`);
    next();
  } catch (err) {
    logger.error(`[AUTH] Unexpected error: ${err.message} - ${req.method} ${req.originalUrl}`);
    return res.status(500).json({ message: "Server error during authentication" });
  }
};

/**
 * Middleware to restrict access to specific roles
 * @param {Array|string} roles - Array of roles or a single role allowed to access the route
 */
export const requireRole = (roles = []) => {
  // Ensure roles is always an array
  if (typeof roles === "string") roles = [roles];

  return (req, res, next) => {
    if (!req.user) {
      logger.warn(`[ROLE] No user in request - ${req.method} ${req.originalUrl}`);
      return res.status(401).json({ message: "Unauthorized: no user info" });
    }

    if (!roles.includes(req.user.role)) {
      logger.warn(`[ROLE] Forbidden access for role "${req.user.role}" - ${req.method} ${req.originalUrl}`);
      return res.status(403).json({ message: "Forbidden: insufficient role" });
    }

    logger.info(`[ROLE] Access granted for role "${req.user.role}" - ${req.method} ${req.originalUrl}`);
    next();
  };
};
