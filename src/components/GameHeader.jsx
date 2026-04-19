export const GameHeader = ({ score, moves, onReset }) => {
  return (
    <div className="w-full max-w-xl rounded-2xl border border-blue-900 bg-[#09122b] px-6 py-6 text-center shadow-lg sm:px-8">
      <h1 className="text-3xl font-bold sm:text-5xl">🎮 Memory Card Game</h1>

      <div className="mt-5 flex items-center justify-center gap-8 sm:gap-12">
        <div className="text-center">
          <span className="block text-xs uppercase tracking-wider text-gray-400">
            Score:
          </span>
          <span className="text-2xl font-bold text-indigo-400 sm:text-4xl">
            {score}
          </span>
        </div>

        <div className="text-center">
          <span className="block text-xs uppercase tracking-wider text-gray-400">
            Moves:
          </span>
          <span className="text-2xl font-bold text-indigo-400 sm:text-4xl">
            {moves}
          </span>
        </div>
      </div>

      <button
        onClick={onReset}
        className="mt-6 rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white transition hover:bg-indigo-500 active:scale-95"
      >
        New Game
      </button>
    </div>
  );
};