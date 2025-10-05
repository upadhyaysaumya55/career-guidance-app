// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg sticky top-0 z-50">
      {/* Main Container */}
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide hover:text-gray-200 transition"
        >
          Career<span className="text-yellow-300">Guide</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link
            to="/colleges"
            className="hover:text-yellow-300 transition font-medium"
          >
            Colleges
          </Link>

          <Link
            to="/eligibility"
            className="hover:text-yellow-300 transition font-medium"
          >
            Eligibility Check
          </Link>

          {user ? (
            <>
              <Link
                to="/profile"
                className="hover:text-yellow-300 transition font-medium"
              >
                Profile
              </Link>
              <Link
                to="/test"
                className="hover:text-yellow-300 transition font-medium"
              >
                Aptitude Test
              </Link>
              <Link
                to="/applications"
                className="hover:text-yellow-300 transition font-medium"
              >
                Applications
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition shadow-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-yellow-300 transition font-medium"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="hover:text-yellow-300 transition font-medium"
              >
                Signup
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl focus:outline-none transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 space-y-4 transform transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <Link
          to="/colleges"
          className="block hover:text-yellow-300 transition font-medium"
          onClick={() => setIsOpen(false)}
        >
          Colleges
        </Link>

        <Link
          to="/eligibility"
          className="block hover:text-yellow-300 transition font-medium"
          onClick={() => setIsOpen(false)}
        >
          Eligibility Check
        </Link>

        {user ? (
          <>
            <Link
              to="/profile"
              className="block hover:text-yellow-300 transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Profile
            </Link>
            <Link
              to="/test"
              className="block hover:text-yellow-300 transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Aptitude Test
            </Link>
            <Link
              to="/applications"
              className="block hover:text-yellow-300 transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Applications
            </Link>
            <button
              onClick={() => {
                handleLogout();
                setIsOpen(false);
              }}
              className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition shadow-md"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="block hover:text-yellow-300 transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="block hover:text-yellow-300 transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
