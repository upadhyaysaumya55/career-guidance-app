import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const CareerSelection = () => {
  const [career, setCareer] = useState("");
  const navigate = useNavigate();
  const { updateProfile } = useAuth();

  const handleSubmit = () => {
    if (!career) return alert("Select career first!");
    updateProfile({ career });
    navigate("/colleges");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Select Career Path</h2>
      <select value={career} onChange={e => setCareer(e.target.value)} className="border p-2 rounded">
        <option value="">-- Choose --</option>
        <option value="engineering">Engineering</option>
        <option value="management">Management</option>
      </select>
      <button onClick={handleSubmit} className="ml-2 bg-blue-600 text-white px-4 py-2 rounded">Next</button>
    </div>
  );
};

export default CareerSelection;
