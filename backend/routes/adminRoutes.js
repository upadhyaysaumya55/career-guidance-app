import express from "express";
import {
  createUser,
  loginUser,
  getUsers,
  getSingleAdmin,
  updateAdmin,
  deleteUser,
  verifyToken,
  adminOnly,
} from "../controllers/adminController.js";

const router = express.Router();

// -----------------------------
// PUBLIC ROUTES
// -----------------------------
router.post("/register", createUser);
router.post("/login", loginUser);

// -----------------------------
// PROTECTED ROUTES (admin only)
// -----------------------------
router.get("/", verifyToken, adminOnly, getUsers);
router.get("/:id", verifyToken, adminOnly, getSingleAdmin);
router.put("/:id", verifyToken, adminOnly, updateAdmin);
router.delete("/:id", verifyToken, adminOnly, deleteUser);

export default router;
