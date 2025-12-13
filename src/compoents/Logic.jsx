import data from "../data";
import Questions from "./Questions";
import { useState } from "react";
import Result from "./Result";
import Header from "./Header";

const ArrowRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2.5}
    stroke="currentColor"
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
    />
  </svg>
);

const ArrowLeft = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2.5}
    stroke="currentColor"
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
    />
  </svg>
);

function DataMapping() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const { question, options, correct } = data[currentIndex];

  const handleOptionClick = (selectedProp) => {
    setSelectedOption(selectedProp);
    setIsAnswered(true);
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentIndex(0);
    setResult(false);
    setIsAnswered(false);
    setSelectedOption(null);
  };

  const handelNext = () => {
    if (selectedOption === correct) setScore(score + 1);
    if (currentIndex < data.length - 1) setCurrentIndex(currentIndex + 1);
    setIsAnswered(false);
    setSelectedOption(null);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsAnswered(false);
      setSelectedOption(null);
    }
  };

  const handelResult = () => {
    if (selectedOption === correct) setScore(score + 1);
    setResult(true);
  };

  if (result) {
    const percentage = Math.round((score / data.length) * 100);
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#BECFEE] via-[#71C6E2] to-[#D9F4FA]">
        <Result score={percentage} restart={restartQuiz} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-sans bg-gradient-to-br from-[#BECFEE] via-[#71C6E2] to-[#D9F4FA]">
      <div className="bg-white w-full max-w-4xl rounded-[50px] shadow-2xl p-8 md:p-12 relative border border-white/50">
        <Header />

        <div className="flex gap-2 mb-10 px-4 max-w-2xl mx-auto">
          {data.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full flex-1 transition-colors duration-300 ${
                index <= currentIndex ? "bg-slate-800" : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <Questions
            question={question}
            answer={options}
            handleClick={handleOptionClick}
            selectedOption={selectedOption}
          />
        </div>
        <div className="mt-12 flex justify-end gap-4">
          {currentIndex === data.length - 1 ? (
            <button
              onClick={handelResult}
              disabled={!isAnswered}
              className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 shadow-lg ${
                isAnswered
                  ? "bg-gradient-to-r from-sky-200 to-sky-300 text-sky-900 hover:scale-105 hover:shadow-xl"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed shadow-none"
              }`}
            >
              Submit
            </button>
          ) : (
            <>
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`p-4 rounded-2xl transition-all duration-200 ${
                  currentIndex === 0
                    ? "opacity-0 pointer-events-none"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                <ArrowLeft />
              </button>

              <button
                onClick={handelNext}
                disabled={!isAnswered}
                className={`p-4 rounded-2xl transition-all duration-300 shadow-lg ${
                  isAnswered
                    ? "bg-gradient-to-r from-sky-200 to-sky-300 text-sky-900 hover:scale-105 hover:shadow-xl"
                    : "bg-gray-100 text-gray-300 cursor-not-allowed shadow-none"
                }`}
              >
                <ArrowRight />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default DataMapping;
