import mongoose from "mongoose";

// Course subdocument schema
const CourseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    level: {
      type: String,
      enum: ["Undergraduate", "Postgraduate", "Doctorate"],
      default: "Undergraduate",
    },
    durationMonths: { type: Number, min: 1, default: 36 }, // duration in months
    eligibility: {
      minCGPA: { type: Number, min: 0, max: 10, default: 0 },
      minExamScore: { type: Number, min: 0, default: 0 },
    },
  },
  { _id: false }
);

// College schema
const CollegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    country: { type: String, required: true },
    city: { type: String, required: true },
    ranking: { type: Number, min: 0, default: 0 },
    fees: {
      tuition: { type: Number, required: true, min: 0 },
      housing: { type: Number, default: 0, min: 0 },
    },
    eligibility: {
      minCGPA: { type: Number, min: 0, max: 10, default: 0 },
      minExamScore: { type: Number, min: 0, default: 0 },
    },
    placementRate: { type: Number, min: 0, max: 100, default: 0 }, // percentage
    scholarships: { type: [String], default: [] }, // list of scholarships
    facilities: { type: [String], default: [] },
    rules: { type: String, default: "" },
    courses: { type: [CourseSchema], default: [] },
    logoUrl: { type: String, default: "" }, // optional for UI
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // admin ID
  },
  { timestamps: true }
);

// Ensure combination of name + city is unique
CollegeSchema.index({ name: 1, city: 1 }, { unique: true });

export default mongoose.model("College", CollegeSchema);
