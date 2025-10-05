// src/pages/ApplicationsDashboard.jsx
import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as api from "../services/api";
import useAuth from "../hooks/useAuth";

const ApplicationsDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    message: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [processingId, setProcessingId] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Fetch applications from backend API
  const fetchApplications = useCallback(async () => {
    if (!user?._id) return;
    setLoading(true);
    try {
      const data = await api.getApplications(); // backend handles user filtering
      setApplications(data);
    } catch (err) {
      console.error("Error fetching applications:", err);
      // fallback to localStorage
      const stored = JSON.parse(localStorage.getItem("applications") || "[]");
      setApplications(stored);
    } finally {
      setLoading(false);
    }
  }, [user?._id]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  // Save to localStorage whenever applications change
  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  // Handle Apply to College
  const handleApply = async (collegeId) => {
    try {
      setProcessingId(collegeId);
      await api.applyToCollege(collegeId, { userId: user._id });
      // Update status locally
      setApplications((prev) =>
        prev.map((app) =>
          app._id === collegeId ? { ...app, status: "Applied" } : app
        )
      );
      setMessage("Applied successfully ✅");
    } catch (err) {
      console.error("Error applying:", err);
      setMessage("Failed to apply ❌");
    } finally {
      setProcessingId(null);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Handle Withdraw Application
  const handleWithdraw = async (id) => {
    try {
      setProcessingId(id);
      await api.request(`/applications/${id}`, { method: "DELETE" });
      setApplications((prev) =>
        prev.map((app) =>
          app._id === id ? { ...app, status: "Not Applied" } : app
        )
      );
      setMessage("Withdrawn successfully ✅");
    } catch (err) {
      console.error("Error withdrawing:", err);
      setMessage("Failed to withdraw ❌");
    } finally {
      setProcessingId(null);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Delete application (local only)
  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      const updated = [...applications];
      updated.splice(index, 1);
      setApplications(updated);
      setMessage("Application deleted successfully ✅");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Start editing
  const handleEdit = (index) => {
    setEditingIndex(index);
    setFormData(applications[index]);
  };

  // Handle input changes in edit form
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save edited application
  const handleSave = async () => {
    if (!formData.name || !formData.email || !formData.course) {
      alert("Please fill in all required fields.");
      return;
    }
    try {
      // Backend update API can be used here if implemented
      const updated = [...applications];
      updated[editingIndex] = formData;
      setApplications(updated);
      setEditingIndex(null);
      setFormData({ name: "", email: "", course: "", message: "" });
      setMessage("Application updated successfully ✅");
    } catch (err) {
      console.error("Error updating application:", err);
      setMessage("Failed to update ❌");
    } finally {
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingIndex(null);
    setFormData({ name: "", email: "", course: "", message: "" });
  };

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Applications Dashboard
      </h2>

      {message && <p className="text-green-600 font-medium mb-4">{message}</p>}

      {loading ? (
        <p className="text-gray-600">Loading applications...</p>
      ) : applications.length === 0 ? (
        <p className="text-gray-600">No applications submitted yet.</p>
      ) : (
        <div className="space-y-6">
          {applications.map((app, index) => (
            <div
              key={app._id || index}
              className="bg-white shadow-lg rounded-xl p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center"
            >
              {editingIndex === index ? (
                <div className="w-full space-y-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  >
                    <option value="">Select a course</option>
                    <option value="btech">B.Tech</option>
                    <option value="mba">MBA</option>
                    <option value="mtech">M.Tech</option>
                    <option value="phd">PhD</option>
                  </select>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message"
                    rows="3"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="text-lg font-semibold">{app.name}</h3>
                    <p className="text-gray-600">{app.email}</p>
                    <p className="text-gray-700 font-medium mt-1">
                      Course: {app.course?.toUpperCase()}
                    </p>
                    <p className="text-gray-500 text-sm">
                      College ID:{" "}
                      <span className="font-semibold">{app._id || "N/A"}</span>
                    </p>
                    {app.message && (
                      <p className="text-gray-600 mt-1 italic">"{app.message}"</p>
                    )}
                    <p className="text-sm mt-1 font-medium">
                      Status: {app.status || "Not Applied"}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-0 flex flex-wrap gap-2">
                    <button
                      onClick={() => handleEdit(index)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Edit
                    </button>
                    <Link
                      to={`/colleges/${app._id}`}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                      View College
                    </Link>
                    <button
                      onClick={() => navigate(`/college/apply/${app._id}`)}
                      className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
                    >
                      Edit in College Page
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleApply(app._id)}
                      disabled={processingId === app._id}
                      className={`bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition ${
                        processingId === app._id ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      Apply
                    </button>
                    <button
                      onClick={() => handleWithdraw(app._id)}
                      disabled={processingId === app._id}
                      className={`bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition ${
                        processingId === app._id ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      Withdraw
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicationsDashboard;
