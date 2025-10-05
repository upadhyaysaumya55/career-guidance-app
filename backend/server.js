// backend/server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import logger from "./config/logger.js";

// Routes
import adminRoutes from "./routes/adminRoutes.js";
import collegeRoutes from "./routes/collegeRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import eligibilityRoutes from "./routes/eligibilityRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

// Middleware
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

// -------------------
// Middleware
// -------------------
app.use(cors());
app.use(express.json()); // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse URL-encoded bodies

// -------------------
// Root route
// -------------------
app.get("/", (req, res) => {
  res.send("🚀 Career Guidance App Backend is running");
});

// -------------------
// API routes
// -------------------
app.use("/api/admin", adminRoutes);
app.use("/api/colleges", collegeRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/eligibility", eligibilityRoutes);
app.use("/api/applications", applicationRoutes);

// -------------------
// Error handling middleware
// -------------------
app.use(errorHandler);

// -------------------
// MongoDB connection
// -------------------
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/careerdb";

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    logger.info("✅ Connected to MongoDB");
    app.listen(PORT, () => logger.info(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    logger.error(`❌ MongoDB connection error: ${err.message}`);
    process.exit(1);
  });

// -------------------
// Global error handlers
// -------------------
process.on("unhandledRejection", (err) => {
  logger.error(`❌ Unhandled Promise Rejection: ${err.message}`);
  process.exit(1);
});

process.on("uncaughtException", (err) => {
  logger.error(`❌ Uncaught Exception: ${err.message}`);
  process.exit(1);
});
