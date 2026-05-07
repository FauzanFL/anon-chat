// ─── IdlePanel ────────────────────────────────────────────────────────────────
interface IdleProps {
  onStart: () => void;
}

export function IdlePanel({ onStart }: IdleProps) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8">
      {/* Icon */}
      <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center">
        <svg
          className="w-8 h-8 text-zinc-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </div>

      {/* Copy */}
      <div className="text-center">
        <p className="text-zinc-200 font-bold text-lg mb-2">
          Talk to a stranger
        </p>
        <p className="text-zinc-600 text-xs leading-relaxed font-mono">
          Anonymous. Ephemeral. No logs.
          <br />
          Chat history is deleted when session ends.
        </p>
      </div>

      {/* CTA */}
      <button
        onClick={onStart}
        className="px-8! py-3! rounded-2xl font-bold text-sm tracking-wide text-black transition-all duration-150 hover:brightness-110 hover:-translate-y-0.5 bg-[linear-gradient(135deg,#34d399,#10b981)]"
        style={{ background: "linear-gradient(135deg, #34d399, #10b981)" }}
      >
        Start chatting →
      </button>

      {/* Feature tags */}
      <div className="flex gap-2 flex-wrap justify-center">
        {["end-to-end", "no registration", "ephemeral"].map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-full text-[10px] font-mono text-zinc-600 border border-zinc-800"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── DisconnectedPanel ────────────────────────────────────────────────────────
interface DisconnectedProps {
  onReconnect: () => void;
  onGoHome: () => void;
}

export function DisconnectedPanel({
  onReconnect,
  onGoHome,
}: DisconnectedProps) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-8">
      {/* Icon */}
      <div className="w-14 h-14 rounded-full border border-red-900/50 bg-red-950/30 flex items-center justify-center">
        <svg
          className="w-6 h-6 text-red-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
          />
        </svg>
      </div>

      {/* Copy */}
      <div className="text-center">
        <p className="text-zinc-200 font-semibold text-sm mb-1">
          Stranger disconnected
        </p>
        <p className="text-zinc-600 text-[11px] font-mono">
          Chat history has been permanently deleted
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onReconnect}
          className="px-6 py-2.5 rounded-xl font-bold text-sm text-black transition-all duration-150 hover:brightness-110 hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg, #34d399, #10b981)" }}
        >
          New chat
        </button>
        <button
          onClick={onGoHome}
          className="px-5 py-2.5 rounded-xl border border-zinc-700 text-zinc-400 text-sm hover:border-zinc-500 hover:text-zinc-300 transition-all duration-150"
        >
          Home
        </button>
      </div>
    </div>
  );
}
