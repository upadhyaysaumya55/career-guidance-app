// src/pages/CollegeApply.jsx
import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { applyToCollege, getApplications } from "../services/api";

const CollegeApply = () => {
  const { id } = useParams(); // college id
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [submittedApp, setSubmittedApp] = useState(null);

  // Load existing application from backend
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const apps = await getApplications();
        const existing = apps.find((app) => app.collegeId === id);
        if (existing) {
          setSubmittedApp(existing);
          setName(existing.name);
          setEmail(existing.email);
          setCourse(existing.course);
          setMessage(existing.message);
        }
      } catch (err) {
        console.error("Error fetching applications:", err);
      }
    };
    fetchApplications();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !course) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      const applicationData = { name, email, course, message };
      await applyToCollege(id, applicationData);

      setSuccess("✅ Application submitted successfully!");
      setError("");
      setSubmittedApp(applicationData);
    } catch (err) {
      console.error("Error submitting application:", err);
      setError(err.body?.message || "Failed to submit application.");
    }
  };

  const handleEdit = () => {
    setSuccess("");
    setSubmittedApp(null); // allow editing again
  };

  const handleDelete = async () => {
    try {
      // Call backend API to delete application if available
      // Example: await deleteApplication(id);
      // For now, just reset form (you can implement delete API later)
      setName("");
      setEmail("");
      setCourse("");
      setMessage("");
      setSubmittedApp(null);
      setSuccess("❌ Application cancelled.");
      setError("");
    } catch (err) {
      console.error("Error deleting application:", err);
      setError("Failed to delete application.");
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8">
      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800">Apply to College</h2>
        <p className="text-gray-600 mt-2">
          You are applying to college ID:{" "}
          <span className="font-semibold">{id}</span>
        </p>

        {error && <p className="text-red-500 mt-4">{error}</p>}
        {success && <p className="text-green-600 mt-4">{success}</p>}

        {/* If already submitted, show edit/delete buttons */}
        {submittedApp && success ? (
          <div className="mt-6 space-x-4">
            <button
              onClick={handleEdit}
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
            >
              ✏️ Edit Application
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              ❌ Cancel Application
            </button>
            <button
              onClick={() => navigate("/applications")}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              📄 View All Applications
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Course
              </label>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select a course</option>
                <option value="btech">B.Tech</option>
                <option value="mba">MBA</option>
                <option value="mtech">M.Tech</option>
                <option value="phd">PhD</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Write a message..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit Application
            </button>
          </form>
        )}

        <div className="mt-6">
          <Link to={`/colleges/${id}`} className="text-blue-600 hover:underline">
            ← Back to College Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CollegeApply;
