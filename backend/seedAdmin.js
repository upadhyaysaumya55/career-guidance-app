// backend/seedAdmin.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/careerdb";

async function createAdmin() {
  try {
    // connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // check if admin already exists
    const existing = await User.findOne({ email: "admin@career.com" });
    if (existing) {
      console.log("⚠️ Admin already exists:", existing.email);
      process.exit(0);
    }

    // hash password
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // create new admin (added "name")
    const admin = new User({
      name: "Super Admin",      // ✅ required field
      email: "admin@career.com",
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();
    console.log("✅ Admin created successfully:", admin.email);

    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding admin:", err.message);
    process.exit(1);
  }
}

createAdmin();
