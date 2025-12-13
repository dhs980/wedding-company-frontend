function Result({ score, restart }) {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center relative overflow-hidden">
      <h2 className="text-3xl font-serif text-slate-800 mb-2 italic">
        Your Final score is
      </h2>

      {/* Big Percentage Number */}
      <div className="text-8xl font-serif text-teal-700 font-bold mb-8">
        {score}
        <span className="text-4xl text-teal-500">%</span>
      </div>

      <button
        onClick={restart}
        className="px-8 py-3 bg-sky-100 text-sky-800 rounded-xl font-bold hover:bg-sky-200 transition-colors"
      >
        Start Again
      </button>
    </div>
  );
}

export default Result;
