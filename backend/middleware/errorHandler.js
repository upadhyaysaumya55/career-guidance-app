// backend/middleware/errorHandler.js
import logger from "../config/logger.js";

export const errorHandler = (err, req, res, next) => {
  logger.error(err.message, { stack: err.stack });
  res.status(err.status || 500).json({ message: err.message || "Server Error" });
};
