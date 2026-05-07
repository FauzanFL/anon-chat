export function Background() {
  return (
    <>
      {/* Grid lines */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(52,211,153,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(52,211,153,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top-left glow */}
      <div
        className="fixed top-0 left-0 w-125 h-100 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(52,211,153,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Bottom-right glow */}
      <div
        className="fixed bottom-0 right-0 w-100 h-100 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(139,92,246,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          animation: "noise 8s steps(2) infinite",
        }}
      />
    </>
  );
}
