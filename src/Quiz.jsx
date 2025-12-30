import { useState } from "react";
import questions from "./data/questions.json";

const Quiz = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  // 🎉 Final result screen
  if (currentIndex >= questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="bg-gray-800 p-8 rounded-lg text-center max-w-md w-full">
          <h1 className="text-2xl font-bold mb-4">Quiz Completed 🎉</h1>
          <p className="text-lg mb-2">
            Your Score:{" "}
            <span className="font-semibold text-green-400">
              {score} / {questions.length}
            </span>
          </p>
          <p className="text-gray-400">Great job! Keep practicing 💪</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleSubmit = () => {
    if (!selectedOption) return;

    if (selectedOption === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowResult(false);
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      <div className="bg-gray-800 p-6 rounded-lg max-w-2xl w-full shadow-lg">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-400">
            Question {currentIndex + 1} / {questions.length}
          </span>
          <span className="text-sm px-3 py-1 bg-indigo-600 rounded-full">
            {currentQuestion.category}
          </span>
        </div>

        {/* Question */}
        <h2 className="text-lg font-semibold mb-6">
          {currentQuestion.question}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {Object.entries(currentQuestion.options).map(([key, value]) => {
            let baseClasses =
              "w-full text-left px-4 py-3 rounded border transition";

            if (showResult) {
              if (key === currentQuestion.correctAnswer) {
                baseClasses += " bg-green-600 border-green-500";
              } else if (key === selectedOption) {
                baseClasses += " bg-red-600 border-red-500";
              } else {
                baseClasses += " bg-gray-700 border-gray-600";
              }
            } else {
              baseClasses +=
                selectedOption === key
                  ? " bg-indigo-600 border-indigo-500"
                  : " bg-gray-700 border-gray-600 hover:bg-gray-600";
            }

            return (
              <button
                key={key}
                className={baseClasses}
                onClick={() => setSelectedOption(key)}
                disabled={showResult}
              >
                <span className="font-semibold mr-2">{key}.</span>
                {value}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showResult && (
          <div className="mt-6 bg-gray-900 border border-gray-700 rounded p-4">
            <p className="text-sm text-gray-300">
              <span className="font-semibold text-white">
                Explanation:
              </span>{" "}
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-4">
          {!showResult ? (
            <button
              onClick={handleSubmit}
              disabled={!selectedOption}
              className="px-6 py-2 bg-indigo-600 rounded disabled:opacity-50"
            >
              Submit
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-green-600 rounded"
            >
              {isLastQuestion ? "Finish" : "Next"}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default Quiz;
