function Header() {
  return (
    <div className="text-center mb-8">
      <h1 className="font-serif italic text-4xl md:text-6xl text-[#0e4a5c] mb-4">
        Test Your Knowledge
      </h1>
      <div className="inline-block bg-slate-50 px-6 py-2 rounded-full border border-slate-100">
        <p className="text-slate-500 text-sm font-medium tracking-wide">
          Answer all questions to see your results
        </p>
      </div>
    </div>
  );
}
export default Header;
