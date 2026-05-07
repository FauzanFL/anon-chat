// ─── ConnectingPanel ──────────────────────────────────────────────────────────
export function ConnectingPanel() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
      {/* Spinning arc loader */}
      <div className="relative w-14 h-14">
        <svg
          className="w-14 h-14"
          viewBox="0 0 56 56"
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke="rgba(52,211,153,0.12)"
            strokeWidth="3"
          />
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke="#34d399"
            strokeWidth="3"
            strokeDasharray="50 88"
            strokeLinecap="round"
            style={{
              animation: "spinArc 1.1s linear infinite",
              transformOrigin: "28px 28px",
            }}
          />
        </svg>
        {/* Center pulsing dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-2.5 h-2.5 rounded-full bg-emerald-400"
            style={{ animation: "pulse 1.1s ease-in-out infinite" }}
          />
        </div>
      </div>

      <div className="text-center">
        <p className="text-zinc-300 text-sm font-semibold">
          Establishing connection...
        </p>
        <p className="text-zinc-600 text-[11px] font-mono mt-1 tracking-wider">
          encrypting channel · securing session
        </p>
      </div>
    </div>
  );
}

// ─── WaitingPanel ─────────────────────────────────────────────────────────────
interface WaitingProps {
  onCancel: () => void;
}

export function WaitingPanel({ onCancel }: WaitingProps) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
      {/* Radar pulse */}
      <div className="relative w-24 h-24 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute rounded-full border border-emerald-400"
            style={{
              inset: 0,
              animation: `radarRing 2s ease-out ${i * 0.55}s infinite`,
              opacity: 0,
            }}
          />
        ))}
        {/* Center dot */}
        <div className="relative z-10 w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
      </div>

      <div className="text-center">
        <p className="text-zinc-300 text-sm font-semibold">
          Scanning for strangers...
        </p>
        <p className="text-zinc-600 text-[11px] font-mono mt-1 tracking-wider">
          matchmaking in progress
        </p>
      </div>

      <button
        onClick={onCancel}
        className="px-5 py-2 rounded-xl border border-zinc-700 text-zinc-500 text-xs hover:border-zinc-500 hover:text-zinc-300 transition-all duration-150"
      >
        Cancel
      </button>
    </div>
  );
}

// ─── SkipOverlay ──────────────────────────────────────────────────────────────
interface SkipProps {
  visible: boolean;
}

export function SkipOverlay({ visible }: SkipProps) {
  if (!visible) return null;
  return (
    <div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-3 rounded-3xl"
      style={{
        background: "rgba(8,8,16,0.88)",
        animation: "fadeIn 0.2s ease both",
      }}
    >
      <div className="w-11 h-11 rounded-full border border-zinc-700 flex items-center justify-center">
        <svg
          className="w-5 h-5 text-zinc-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 5l7 7-7 7M5 5l7 7-7 7"
          />
        </svg>
      </div>
      <span className="text-zinc-400 text-[11px] font-mono tracking-widest uppercase">
        Finding next...
      </span>
    </div>
  );
}
