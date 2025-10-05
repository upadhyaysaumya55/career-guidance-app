// backend/controllers/testController.js
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Test from "../models/Test.js";
import logger from "../config/logger.js";

// Get current file path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load questions JSON safely
let questionsData = [];
try {
  const questionsPath = path.join(__dirname, "../data/questions.json");
  const rawData = fs.readFileSync(questionsPath, "utf-8");
  questionsData = JSON.parse(rawData);
  logger.info("Questions data loaded successfully");
} catch (err) {
  logger.error("Failed to load questions.json", { message: err.message });
}

/**
 * Get all test questions
 */
export const getQuestions = async () => {
  return questionsData;
};

/**
 * Submit test results
 * @param {string} userId
 * @param {Array} answers
 */
export const submitTest = async (userId, answers) => {
  try {
    const verbal = answers.filter(a => a.section === "verbal" && a.correct).length;
    const quant = answers.filter(a => a.section === "quant" && a.correct).length;
    const gk = answers.filter(a => a.section === "gk" && a.correct).length;
    const total = verbal + quant + gk;

    const test = new Test({
      userId,
      answers,
      verbalScore: verbal,
      quantScore: quant,
      gkScore: gk,
      total,
      completedAt: new Date()
    });

    await test.save();
    logger.info("Test submitted successfully", { userId, testId: test._id });

    return { score: total, testId: test._id };
  } catch (err) {
    logger.error("Submit test error", { message: err.message, userId });
    throw new Error("Failed to submit test");
  }
};

/**
 * Get test results for a user
 * @param {string} userId
 */
export const getResults = async (userId) => {
  try {
    const tests = await Test.find({ userId }).sort({ completedAt: -1 });
    return tests;
  } catch (err) {
    logger.error("Get results error", { message: err.message, userId });
    throw new Error("Failed to fetch test results");
  }
};
