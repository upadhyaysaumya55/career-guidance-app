import mongoose from "mongoose";

const testSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  answers: [
    {
      questionId: String,
      answer: String,
      correct: Boolean,
      section: String,
    }
  ],
  verbalScore: { type: Number, default: 0 },
  quantScore: { type: Number, default: 0 },
  gkScore: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  completedAt: { type: Date, default: Date.now },
});

const Test = mongoose.model("Test", testSchema);
export default Test;
