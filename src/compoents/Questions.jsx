function Questions({ question, answer, handleClick, selectedOption }) {
  return (
    <div className="space-y-6">
      <div className="bg-sky-100 p-6 rounded-2xl text-center border-2 border-sky-200/50">
        <h2 className="text-xl md:text-2xl font-semibold text-slate-800">
          {question}
        </h2>
      </div>

      <div className="space-y-3">
        {answer.map((el, index) => {
          const isSelected = selectedOption === el;

          return (
            <button
              key={index}
              onClick={() => handleClick(el)}
              className={`w-full p-4 rounded-xl border-2 text-center transition-all duration-200 font-medium text-lg ${
                isSelected
                  ? "border-green-500 bg-white text-slate-900 shadow-md ring-1 ring-green-500" // Green border for selected
                  : "border-sky-50 bg-white text-slate-600 hover:border-sky-200 hover:shadow-sm"
              }`}
            >
              {el}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Questions;
