export const WinMessage = ({ moves }) => {
  return (
    <div className="mt-6 w-full max-w-md rounded-xl border border-green-700 bg-green-900/20 px-6 py-4 text-center shadow-md">
      <h2 className="text-2xl font-bold text-green-400">Congratulations!</h2>
      <p className="mt-2 text-gray-200">
        You completed the game in <span className="font-bold">{moves}</span>{" "}
        moves!
      </p>
    </div>
  );
};