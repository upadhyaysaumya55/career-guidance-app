import { useState } from "react";

const AptitudeTest = () => {
  // Course-wise questions
  const courseQuestions = {
    btech: [
      {
        question: "Which subject is most important for B.Tech entrance exams?",
        options: ["Physics, Chemistry, Math", "Biology", "History", "Economics"],
        answer: "Physics, Chemistry, Math",
      },
      {
        question: "What is the duration of a typical B.Tech program?",
        options: ["2 years", "3 years", "4 years", "5 years"],
        answer: "4 years",
      },
    ],
    mba: [
      {
        question: "Which exam is commonly required for MBA admission?",
        options: ["NEET", "CAT", "JEE", "UPSC"],
        answer: "CAT",
      },
      {
        question: "Which subject is most tested in MBA entrance exams?",
        options: ["Aptitude & Reasoning", "Physics", "Biology", "History"],
        answer: "Aptitude & Reasoning",
      },
    ],
    mtech: [
      {
        question: "Which exam is mainly required for M.Tech admission?",
        options: ["CAT", "GATE", "NEET", "XAT"],
        answer: "GATE",
      },
      {
        question: "M.Tech is generally pursued after which degree?",
        options: ["B.Tech", "MBA", "BBA", "12th Class"],
        answer: "B.Tech",
      },
    ],
    phd: [
      {
        question: "PhD programs usually focus on?",
        options: ["Research", "Sports", "Teaching only", "Job placement"],
        answer: "Research",
      },
      {
        question: "What is the typical duration of a PhD program in India?",
        options: ["1 year", "2 years", "3-6 years", "10 years"],
        answer: "3-6 years",
      },
    ],
  };

  // Merge all course questions into one test
  const questions = [
    ...courseQuestions.btech,
    ...courseQuestions.mba,
    ...courseQuestions.mtech,
    ...courseQuestions.phd,
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (selected === questions[currentIndex].answer) {
      setScore(score + 1);
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl p-6 sm:p-8 mt-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">
        College Aptitude Test (Course-wise)
      </h2>

      {showResult ? (
        <div className="text-center">
          <p className="text-xl font-semibold text-green-600">
            🎉 Test Completed!
          </p>
          <p className="mt-2 text-lg">
            Your Score:{" "}
            <span className="font-bold">
              {score} / {questions.length}
            </span>
          </p>
        </div>
      ) : (
        <div>
          <p className="text-lg font-medium mb-4 text-gray-700">
            {currentIndex + 1}. {questions[currentIndex].question}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {questions[currentIndex].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(option)}
                className={`px-4 py-2 rounded-lg border transition font-medium ${
                  selected === option
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {selected && (
            <div className="mt-6 text-center">
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                {currentIndex + 1 === questions.length
                  ? "Finish Test"
                  : "Next Question"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AptitudeTest;
