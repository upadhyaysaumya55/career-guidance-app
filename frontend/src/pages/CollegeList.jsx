// src/pages/CollegeList.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

const CollegeList = () => {
  const [tuitionMax, setTuitionMax] = useState("");
  const [placementMin, setPlacementMin] = useState("");
  const [scholarship, setScholarship] = useState(false);

  // Updated colleges with numeric tuition and placementRate for filtering
  const colleges = [
    {
      id: 1,
      name: "IIT Delhi",
      location: "Delhi",
      ranking: "India Rank #2",
      tuition: 200000,
      courses: ["B.Tech", "M.Tech", "MBA"],
      facilities: ["Hostel", "Library", "Labs", "Sports"],
      placements: "Average package: ₹16 LPA",
      placementRate: 85,
      scholarships: true,
    },
    {
      id: 2,
      name: "IIM Bangalore",
      location: "Bangalore",
      ranking: "India Rank #1 (MBA)",
      tuition: 2300000,
      courses: ["MBA", "Executive MBA", "PhD"],
      facilities: ["Hostel", "Auditorium", "Sports Complex", "Cafeteria"],
      placements: "Average package: ₹34 LPA",
      placementRate: 95,
      scholarships: true,
    },
    {
      id: 3,
      name: "BITS Pilani",
      location: "Pilani",
      ranking: "India Rank #5",
      tuition: 180000,
      courses: ["B.E", "M.Sc", "MBA"],
      facilities: ["Hostel", "Labs", "Library", "Innovation Center"],
      placements: "Average package: ₹14 LPA",
      placementRate: 80,
      scholarships: false,
    },
  ];

  // Filtered colleges based on user inputs
  const filteredColleges = colleges.filter(
    (c) =>
      (!scholarship || c.scholarships) &&
      (!tuitionMax || c.tuition <= tuitionMax) &&
      (!placementMin || c.placementRate >= placementMin)
  );

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-6">
      <h2 className="text-3xl font-bold mb-8 text-center">Top Colleges</h2>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 justify-center mb-6">
        <input
          type="number"
          placeholder="Max Tuition"
          value={tuitionMax}
          onChange={(e) => setTuitionMax(Number(e.target.value))}
          className="p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Min Placement %"
          value={placementMin}
          onChange={(e) => setPlacementMin(Number(e.target.value))}
          className="p-2 border rounded"
        />
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={scholarship}
            onChange={(e) => setScholarship(e.target.checked)}
          />
          Scholarship available
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredColleges.map((college) => (
          <div
            key={college.id}
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {college.name}
            </h3>
            <p className="text-gray-600">{college.location}</p>
            <p className="text-sm text-gray-500">{college.ranking}</p>

            <div className="mt-3">
              <p className="text-sm">
                <span className="font-semibold">Fees:</span> ₹{college.tuition.toLocaleString()} / year
              </p>
              <p className="text-sm mt-1">
                <span className="font-semibold">Placements:</span> {college.placements}
              </p>
            </div>

            <div className="mt-3">
              <p className="text-sm font-semibold">Courses:</p>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {college.courses.map((course, index) => (
                  <li key={index}>{course}</li>
                ))}
              </ul>
            </div>

            <div className="mt-3">
              <p className="text-sm font-semibold">Facilities:</p>
              <ul className="flex flex-wrap gap-2 mt-1">
                {college.facilities.map((facility, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
                  >
                    {facility}
                  </span>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <Link
                to={`/colleges/${college.id}`}
                className="inline-block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollegeList;
