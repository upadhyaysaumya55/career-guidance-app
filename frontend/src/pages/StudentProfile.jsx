// src/pages/StudentProfile.jsx
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const StudentProfile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-gray-600 text-lg">
          You need to{" "}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            login
          </span>{" "}
          to access your profile.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full text-center">
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {user.name ? user.name[0].toUpperCase() : "U"}
          </div>
        </div>

        {/* User Info */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {user.name || "User"}
        </h2>
        <p className="text-gray-600 mb-4">{user.email || "user@example.com"}</p>

        {/* Actions */}
        <div className="flex flex-col space-y-3">
          <button
            onClick={() => navigate("/edit-profile")}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-2 rounded-lg font-medium shadow-md hover:opacity-90 transition"
          >
            Edit Profile
          </button>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium shadow-md transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
