// frontend/src/pages/CollegeRegistration.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function CollegeRegistration() {
  const { id } = useParams(); // college id
  const [college, setCollege] = useState(null);
  const [course, setCourse] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      const c = await api.request(`/colleges/${id}`);
      setCollege(c);
      setCourse(c.courses?.[0]?.name ?? "");
    })();
  }, [id]);

  const apply = async () => {
    try {
      await api.request("/applications/apply", { method: "POST", body: JSON.stringify({ collegeId: id, course }) });
      alert("Application submitted");
      nav("/profile");
    } catch (err) {
      alert(err.message || "Cannot apply");
    }
  };

  if (!college) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-6">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-2">{college.name}</h2>
        <p className="mb-4">{college.city}, {college.country}</p>

        <label className="block mb-2">Choose Course</label>
        <select value={course} onChange={e=>setCourse(e.target.value)} className="border p-2 rounded mb-4">
          {college.courses?.map(c => <option key={c.name}>{c.name}</option>)}
        </select>

        <button onClick={apply} className="bg-blue-600 text-white px-4 py-2 rounded">Apply</button>
      </div>
    </div>
  );
}
