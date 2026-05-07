import type { ChatStatus } from "../types/Chat";
import { StatusPill } from "./StatusPill";

interface Props {
  status: ChatStatus;
}

export function AppHeader({ status }: Props) {
  return (
    <header
      className="w-full max-w-lg flex items-center justify-between"
      style={{ animation: "fadeUp 0.4s ease both" }}
    >
      <div>
        <h1
          className="text-xl font-extrabold tracking-tight leading-none"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          <span
            style={{
              background:
                "linear-gradient(90deg, #34d399 0%, #a78bfa 50%, #34d399 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 3s linear infinite",
            }}
          >
            anon
          </span>
          <span className="text-zinc-200">.chat</span>
        </h1>
        <p
          className="text-zinc-600 text-[9px] mt-0.5 tracking-widest uppercase"
          style={{ fontFamily: "monospace" }}
        >
          end-to-end ephemeral
        </p>
      </div>

      <StatusPill status={status} />
    </header>
  );
}
