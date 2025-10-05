import { Link } from "react-router-dom";

const LocationSelection = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-6">
      <h2 className="text-3xl font-bold">Where do you want to study?</h2>
      <div className="flex gap-6">
        <Link to="/colleges" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
          India
        </Link>
        <Link to="/colleges" className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">
          Abroad
        </Link>
      </div>
    </div>
  );
};
export default LocationSelection;
