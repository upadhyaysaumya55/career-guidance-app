// src/pages/CollegeDetails.jsx
import { useParams, Link } from "react-router-dom";

const CollegeDetails = () => {
  const { id } = useParams();

  // Same data structure as in CollegeList
  const colleges = [
    {
      id: 1,
      name: "IIT Delhi",
      location: "Delhi",
      ranking: "India Rank #2",
      fees: "₹2,00,000 / year",
      courses: ["B.Tech", "M.Tech", "MBA"],
      facilities: ["Hostel", "Library", "Labs", "Sports"],
      placements: "Average package: ₹16 LPA",
      description:
        "IIT Delhi is one of India’s premier technical institutes known for innovation, research, and world-class faculty.",
    },
    {
      id: 2,
      name: "IIM Bangalore",
      location: "Bangalore",
      ranking: "India Rank #1 (MBA)",
      fees: "₹23,00,000 (2 years)",
      courses: ["MBA", "Executive MBA", "PhD"],
      facilities: ["Hostel", "Auditorium", "Sports Complex", "Cafeteria"],
      placements: "Average package: ₹34 LPA",
      description:
        "IIM Bangalore is one of the leading management institutes in India, globally recognized for its MBA programs.",
    },
    {
      id: 3,
      name: "BITS Pilani",
      location: "Pilani",
      ranking: "India Rank #5",
      fees: "₹1,80,000 / year",
      courses: ["B.E", "M.Sc", "MBA"],
      facilities: ["Hostel", "Labs", "Library", "Innovation Center"],
      placements: "Average package: ₹14 LPA",
      description:
        "BITS Pilani is a private university of international repute, fostering research and entrepreneurship.",
    },
  ];

  const college = colleges.find((c) => c.id === parseInt(id));

  if (!college) {
    return (
      <div className="px-4 py-6 text-center">
        <h2 className="text-2xl font-bold text-red-600">College Not Found</h2>
        <Link to="/colleges" className="text-blue-600 hover:underline mt-3 inline-block">
          Back to College List
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8">
      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-3xl font-bold text-gray-800">{college.name}</h2>
        <p className="text-gray-600">{college.location}</p>
        <p className="text-sm text-gray-500">{college.ranking}</p>

        <p className="mt-4 text-gray-700">{college.description}</p>

        <div className="mt-4">
          <p className="text-sm">
            <span className="font-semibold">Fees:</span> {college.fees}
          </p>
          <p className="text-sm mt-1">
            <span className="font-semibold">Placements:</span>{" "}
            {college.placements}
          </p>
        </div>

        <div className="mt-4">
          <p className="text-sm font-semibold">Courses Offered:</p>
          <ul className="list-disc list-inside text-sm text-gray-700">
            {college.courses.map((course, index) => (
              <li key={index}>{course}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <p className="text-sm font-semibold">Facilities:</p>
          <ul className="flex flex-wrap gap-2 mt-1">
            {college.facilities.map((facility, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full"
              >
                {facility}
              </span>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex justify-between items-center">
          <Link
            to="/colleges"
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            Back to List
          </Link>
          <Link
            to={`/colleges/${college.id}/apply`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CollegeDetails;
