import { useState } from "react";

// All aptitude questions
const aptitudeQuestions = [
  // === Verbal Section ===
  {
    section: "Verbal",
    question: "Choose the word most similar to 'Obstinate'.",
    options: ["Flexible", "Stubborn", "Intelligent", "Weak"],
    answer: "Stubborn",
  },
  {
    section: "Verbal",
    question: "Select the correctly spelled word.",
    options: ["Recieve", "Receive", "Recive", "Receeve"],
    answer: "Receive",
  },
  {
    section: "Verbal",
    question: "Fill in the blank: 'She was very _______ about finishing her project on time.'",
    options: ["careless", "diligent", "lazy", "indifferent"],
    answer: "diligent",
  },
  {
    section: "Verbal",
    question: "Find the odd one out.",
    options: ["Dog", "Cat", "Lion", "Car"],
    answer: "Car",
  },
  {
    section: "Verbal",
    question: "Synonym of 'Alleviate'.",
    options: ["Worsen", "Relieve", "Ignore", "Confuse"],
    answer: "Relieve",
  },

  // === Quantitative Section ===
  {
    section: "Quantitative",
    question: "If 5x + 3 = 18, what is the value of x?",
    options: ["1", "2", "3", "4"],
    answer: "3",
  },
  {
    section: "Quantitative",
    question: "The ratio of boys to girls in a class is 3:2. If there are 30 boys, how many girls are there?",
    options: ["15", "20", "25", "10"],
    answer: "20",
  },
  {
    section: "Quantitative",
    question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "50"],
    answer: "40",
  },
  {
    section: "Quantitative",
    question: "A train travels 120 km in 2 hours. What is its speed in km/h?",
    options: ["40", "50", "60", "70"],
    answer: "60",
  },
  {
    section: "Quantitative",
    question: "If a shirt costs ₹500 and there is a 10% discount, what is the final price?",
    options: ["400", "450", "480", "500"],
    answer: "450",
  },

  // === General Knowledge Section ===
  {
    section: "General Knowledge",
    question: "Who is known as the 'Father of the Nation' in India?",
    options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "Subhash Chandra Bose"],
    answer: "Mahatma Gandhi",
  },
  {
    section: "General Knowledge",
    question: "What is the capital of France?",
    options: ["Rome", "Paris", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    section: "General Knowledge",
    question: "Which planet is known as the 'Red Planet'?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: "Mars",
  },
  {
    section: "General Knowledge",
    question: "Which Indian state has the largest population?",
    options: ["Maharashtra", "Uttar Pradesh", "Bihar", "Tamil Nadu"],
    answer: "Uttar Pradesh",
  },
  {
    section: "General Knowledge",
    question: "Who discovered penicillin?",
    options: ["Alexander Fleming", "Marie Curie", "Albert Einstein", "Isaac Newton"],
    answer: "Alexander Fleming",
  },
];

const AptitudeTest = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [sectionScores, setSectionScores] = useState({
    Verbal: 0,
    Quantitative: 0,
    "General Knowledge": 0,
  });

  const currentQuestion = aptitudeQuestions[currentIndex];

  const handleSelect = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (selected === currentQuestion.answer) {
      setScore(score + 1);
      setSectionScores((prev) => ({
        ...prev,
        [currentQuestion.section]: prev[currentQuestion.section] + 1,
      }));
    }

    if (currentIndex + 1 < aptitudeQuestions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl p-6 sm:p-8 mt-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">
        College Aptitude Test
      </h2>

      {showResult ? (
        <div className="text-center">
          <p className="text-xl font-semibold text-green-600">🎉 Test Completed!</p>
          <p className="mt-2 text-lg">
            Your Total Score: <span className="font-bold">{score} / {aptitudeQuestions.length}</span>
          </p>
          <div className="mt-4 space-y-2">
            {Object.entries(sectionScores).map(([section, sc]) => (
              <p key={section} className="text-gray-700">
                {section}: {sc} / {aptitudeQuestions.filter(q => q.section === section).length}
              </p>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p className="text-lg font-medium mb-4 text-gray-700">
            <span className="font-semibold">{currentQuestion.section}:</span> {currentIndex + 1}. {currentQuestion.question}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuestion.options.map((option, idx) => (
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
                {currentIndex + 1 === aptitudeQuestions.length ? "Finish Test" : "Next Question"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AptitudeTest;
