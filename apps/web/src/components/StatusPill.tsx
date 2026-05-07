import type { ChatStatus } from "../types/Chat";

interface Props {
  status: ChatStatus;
}

const CONFIG: Record<ChatStatus, { pill: string; dot: string; label: string }> =
  {
    idle: {
      pill: "bg-zinc-900 text-zinc-400",
      dot: "bg-zinc-600",
      label: "Not connected",
    },
    connecting: {
      pill: "bg-blue-950/70 text-blue-300",
      dot: "bg-blue-400 animate-pulse",
      label: "Connecting...",
    },
    waiting: {
      pill: "bg-amber-950/70 text-amber-300",
      dot: "bg-amber-400 animate-pulse",
      label: "Finding stranger...",
    },
    chatting: {
      pill: "bg-emerald-950/70 text-emerald-300",
      dot: "bg-emerald-400",
      label: "Connected",
    },
    disconnected: {
      pill: "bg-red-950/70 text-red-300",
      dot: "bg-red-400",
      label: "Disconnected",
    },
    skipping: {
      pill: "bg-violet-950/70 text-violet-300",
      dot: "bg-violet-400 animate-pulse",
      label: "Skipping...",
    },
  };

export function StatusPill({ status }: Props) {
  const c = CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 ${c.pill}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${c.dot}`} />
      {c.label}
    </span>
  );
}
