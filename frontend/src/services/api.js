// src/services/api.js

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Generic request helper
export const request = async (path, options = {}) => {
  const token = localStorage.getItem("token") || localStorage.getItem("adminToken");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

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

// API: Check eligibility
export const checkEligibility = async (data) => {
  return request("/eligibility/check", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

// API: Get list of colleges
export const getColleges = async () => request("/colleges", { method: "GET" });

// API: Get list of applications
export const getApplications = async () => request("/applications", { method: "GET" });

// API: Apply to a college
export const applyToCollege = async (collegeId, applicationData) =>
  request(`/colleges/${collegeId}/apply`, {
    method: "POST",
    body: JSON.stringify(applicationData),
  });

export default { request, checkEligibility, getColleges, getApplications, applyToCollege };
