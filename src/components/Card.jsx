export const Card = ({ card, onClick }) => {
  const isFlipped = card.isFlipped || card.isMatched;

  return (
    <div
      onClick={() => onClick(card)}
      className="h-24 w-24 cursor-pointer sm:h-28 sm:w-28"
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative h-full w-full rounded-xl transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-xl border border-gray-700 bg-[#1a1a1a] text-4xl font-bold shadow-md"
          style={{ backfaceVisibility: "hidden" }}
        >
          ?
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-xl border border-blue-800 bg-[#111827] text-5xl shadow-md"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
          }}
        >
          {card.value}
        </div>
      </div>
    </div>
  );
};