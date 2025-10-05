import { useLocation } from "react-router-dom";

const TestCompletion = () => {
  const { state } = useLocation();
  const score = state?.score || 0;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Test Completed</h2>
      <p>Your Score: {score} / 2</p>
      <p>{score >= 1 ? "Great! Eligible for top colleges." : "Work on skills."}</p>
    </div>
  );
};

export default TestCompletion;
