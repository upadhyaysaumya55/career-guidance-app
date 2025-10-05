import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    collegeId: { type: mongoose.Schema.Types.ObjectId, ref: "College", required: true },
    course: { type: String, required: true },
    message: { type: String, default: "" }, // student message / SOP
    status: {
      type: String,
      enum: ["not_applied", "applied", "under_review", "accepted", "rejected"],
      default: "not_applied",
    },
    submittedAt: { type: Date, default: Date.now },
    withdrawnAt: { type: Date }, // optional: track when student withdraws
    adminComments: { type: String, default: "" }, // optional: for admin feedback
  },
  { timestamps: true }
);

// Ensure a student cannot apply twice to the same college/course
ApplicationSchema.index({ userId: 1, collegeId: 1, course: 1 }, { unique: true });

export default mongoose.model("Application", ApplicationSchema);
