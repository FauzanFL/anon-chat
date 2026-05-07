const STATS = [
  { label: "online now", value: "2,847" },
  { label: "chats today", value: "18.4k" },
  { label: "avg. match", value: "< 2s" },
] as const;

export function StatsBar() {
  return (
    <div
      className="w-full max-w-lg flex justify-center gap-8"
      style={{ animation: "fadeUp 0.45s 0.2s ease both" }}
    >
      {STATS.map((s) => (
        <div key={s.label} className="text-center">
          <div
            className="text-zinc-300 text-sm font-bold"
            style={{ fontFamily: "monospace" }}
          >
            {s.value}
          </div>
          <div className="text-zinc-600 text-[9px] tracking-widest uppercase mt-0.5">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}
