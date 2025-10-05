// src/pages/EligibilityCheck.jsx
import React, { useState, useEffect } from "react";
import { checkEligibility } from "../services/api";

const courses = [
  { name: "B.Tech" },
  { name: "MBA" },
  { name: "MCA" },
  { name: "B.Sc" },
];

const EligibilityCheck = () => {
  const [formData, setFormData] = useState({
    cgpa: "",
    examScore: "",
    course: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  // Calculate eligibility progress based on CGPA & Exam Score
  useEffect(() => {
    const cgpaPercent = (parseFloat(formData.cgpa || 0) / 10) * 50;
    const examPercent = (parseFloat(formData.examScore || 0) / 100) * 50;
    setProgress(Math.min(100, Math.round(cgpaPercent + examPercent)));
  }, [formData.cgpa, formData.examScore]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    if (!formData.course) {
      setResult({ eligible: false, message: "Please select a course." });
      setLoading(false);
      return;
    }

    try {
      // ✅ Call backend API via api.js
      const res = await checkEligibility({
        cgpa: parseFloat(formData.cgpa),
        entranceExam: parseFloat(formData.examScore),
        course: formData.course,
      });

      setResult(res);
    } catch (error) {
      console.error("Eligibility check error:", error);
      setResult({ eligible: false, message: "Server error. Try again later." });
    } finally {
      setLoading(false);
    }
  };

  // Filter courses based on search term
  const filteredCourses = courses
    .map((c) => c.name)
    .filter((c) => c.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="max-w-md mx-auto my-12 p-6 rounded-2xl shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
        🎓 Check Your Eligibility
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col">
          <label className="font-medium mb-1">CGPA</label>
          <input
            type="number"
            step="0.01"
            name="cgpa"
            value={formData.cgpa}
            onChange={handleChange}
            placeholder="Enter your CGPA"
            required
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="font-medium mb-1">Entrance Exam Score</label>
          <input
            type="number"
            name="examScore"
            value={formData.examScore}
            onChange={handleChange}
            placeholder="Enter your exam score"
            required
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="font-medium mb-1">Select Course</label>
          <input
            type="text"
            placeholder="Search course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="p-3 rounded-xl border border-gray-300 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
          >
            <option value="">-- Select Course --</option>
            {filteredCourses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full p-3 rounded-xl text-white font-semibold transition ${
            loading ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Checking..." : "Check Eligibility"}
        </button>
      </form>

      {progress > 0 && (
        <div className="mt-6">
          <label className="font-medium">Eligibility Progress</label>
          <div className="w-full h-5 rounded-xl bg-gray-200 mt-2 overflow-hidden">
            <div
              className={`h-full text-white text-center leading-5 transition-all`}
              style={{
                width: `${progress}%`,
                backgroundColor: progress >= 70 ? "#28a745" : "#ffc107",
              }}
            >
              {progress}%
            </div>
          </div>
        </div>
      )}

      {result && (
        <div
          className={`mt-6 p-4 rounded-xl text-center border ${
            result.eligible
              ? "bg-green-100 border-green-500 text-green-800"
              : "bg-red-100 border-red-500 text-red-800"
          }`}
        >
          <h3 className="font-semibold text-lg mb-1">
            {result.eligible ? "✅ Eligible" : "❌ Not Eligible"}
          </h3>
          <p>{result.message}</p>
        </div>
      )}
    </div>
  );
};

export default EligibilityCheck;
