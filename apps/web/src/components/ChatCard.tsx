import { IdlePanel, DisconnectedPanel } from "./StatePanels";
import { MessageInput } from "./MessageInput";
import type { ChatMessage, ChatStatus } from "../types/Chat";
import { ConnectingPanel, SkipOverlay, WaitingPanel } from "./LoadingPanels";
import { ChatMessages } from "./ChatMessages";

interface Props {
  status: ChatStatus;
  messages: ChatMessage[];
  isTyping: boolean;
  onStart: () => void;
  onSkip: () => void;
  onGoIdle: () => void;
  onSend: (text: string) => void;
}

const SESSION_LABEL: Record<ChatStatus, string> = {
  idle: "○  no session",
  connecting: "●  connecting...",
  waiting: "●  searching...",
  chatting: "●  session active",
  disconnected: "○  session ended",
  skipping: "●  skipping...",
};

export function ChatCard({
  status,
  messages,
  isTyping,
  onStart,
  onSkip,
  onGoIdle,
  onSend,
}: Props) {
  return (
    <div
      className="relative w-full p-5 max-w-2xl rounded-3xl overflow-hidden flex flex-col"
      style={{
        height: "clamp(460px, 78vh, 680px)",
        background: "rgba(12,12,22,0.97)",
        border: "1px solid rgba(52,211,153,0.1)",
        animation:
          "fadeUp 0.45s 0.1s ease both, glowPulse 4s ease-in-out 0.5s infinite",
      }}
    >
      {/* ── Top bar ── */}
      <div
        className="flex items-center gap-3 px-5 py-3.5 shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        {/* Traffic lights */}
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-amber-500/70" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
        </div>

        {/* Session indicator */}
        <div className="flex-1 text-center">
          <span className="text-zinc-600 text-[10px] font-mono tracking-widest">
            {SESSION_LABEL[status]}
          </span>
        </div>

        {/* Spacer to balance traffic lights */}
        <div className="w-13" />
      </div>

      {/* ── Content area ── */}
      <div className="relative flex-1 overflow-hidden">
        {/* Skip overlay (on top of everything) */}
        <SkipOverlay visible={status === "skipping"} />

        {/* State panels */}
        {status === "idle" && <IdlePanel onStart={onStart} />}
        {status === "connecting" && <ConnectingPanel />}
        {status === "waiting" && <WaitingPanel onCancel={onGoIdle} />}
        {status === "disconnected" && (
          <DisconnectedPanel onReconnect={onStart} onGoHome={onGoIdle} />
        )}

        {/* Chat messages (only when chatting or after) */}
        {status === "chatting" && (
          <ChatMessages messages={messages} isTyping={isTyping} />
        )}
      </div>

      {/* ── Input bar ── */}
      <MessageInput
        status={status}
        onSend={onSend}
        onGoIdle={onGoIdle}
        onSkip={onSkip}
      />
    </div>
  );
}
