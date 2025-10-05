import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./context/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CollegeList from "./pages/CollegeList";
import CollegeDetails from "./pages/CollegeDetails";
import LocationSelection from "./pages/LocationSelection";
import StudentProfile from "./pages/StudentProfile";
import AptitudeTest from "./pages/AptitudeTest";
import TestResult from "./pages/TestResult";
import CollegeRegistration from "./pages/CollegeRegistration";
import EditProfile from "./pages/EditProfile";
import CollegeApply from "./pages/CollegeApply";
import ApplicationsDashboard from "./pages/ApplicationsDashboard";
import EligibilityCheck from "./pages/EligibilityCheck";

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<LocationSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/colleges" element={<CollegeList />} />
        <Route path="/colleges/:id" element={<CollegeDetails />} />
        <Route path="/colleges/:id/apply" element={<CollegeApply />} />
        <Route path="/eligibility" element={<EligibilityCheck />} />

        {/* Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <StudentProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test"
          element={
            <ProtectedRoute>
              <AptitudeTest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test-result"
          element={
            <ProtectedRoute>
              <TestResult />
            </ProtectedRoute>
          }
        />
        <Route
          path="/college-registration/:id"
          element={
            <ProtectedRoute>
              <CollegeRegistration />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-profile"
          element={
          <ProtectedRoute>
            <EditProfile />
          </ProtectedRoute>
          }
        />
        <Route
          path="/applications"
          element={
            <ProtectedRoute>
              <ApplicationsDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;
