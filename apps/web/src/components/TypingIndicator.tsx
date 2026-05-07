export function TypingIndicator() {
  return (
    <div
      className="flex items-end gap-2"
      style={{ animation: "bubbleIn 0.2s ease both" }}
    >
      {/* Peer avatar */}
      <div className="w-6 h-6 rounded-full bg-linear-to-br from-violet-600 to-fuchsia-600 shrink-0 flex items-center justify-center mb-0.5">
        <span className="text-[9px] font-bold text-white">?</span>
      </div>

      {/* Dots bubble */}
      <div className="bg-zinc-800 px-3.5 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-zinc-500"
            style={{
              animation: `typingBounce 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
