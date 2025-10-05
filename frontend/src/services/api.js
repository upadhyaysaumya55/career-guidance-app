// Use Vite environment variable, fallback to localhost for dev
const BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

// Generic request helper
export const request = async (path, options = {}) => {
  // Get token from localStorage
  const token = localStorage.getItem("token") || localStorage.getItem("adminToken");

  // Default headers
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  // Add Authorization header if token exists
  if (token) headers["Authorization"] = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error("Network error. Please check your connection.");
  }

  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  if (!res.ok) {
    const error = new Error(body?.message || "API error");
    error.status = res.status;
    error.body = body;
    throw error;
  }

  return body;
};

// -------------------
// API functions
// -------------------

// Eligibility
export const checkEligibility = async (data) => {
  return request("/api/eligibility/check", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

// Get all colleges
export const getColleges = async () => {
  return request("/api/colleges", { method: "GET" });
};

// Get all applications
export const getApplications = async () => {
  return request("/api/applications", { method: "GET" });
};

// Apply to a college
export const applyToCollege = async (collegeId, applicationData) => {
  return request(`/api/colleges/${collegeId}/apply`, {
    method: "POST",
    body: JSON.stringify(applicationData),
  });
};

// Admin API examples
export const getUsers = async () => {
  return request("/api/admin", { method: "GET" });
};

export const createUser = async (userData) => {
  return request("/api/admin", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

export const deleteUser = async (userId) => {
  return request(`/api/admin/${userId}`, { method: "DELETE" });
};

// Export default object for convenience
export default {
  request,
  checkEligibility,
  getColleges,
  getApplications,
  applyToCollege,
  getUsers,
  createUser,
  deleteUser,
};