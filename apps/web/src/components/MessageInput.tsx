import { useState, useRef } from "react";
import type { ChatStatus } from "../types/Chat";

interface Props {
  status: ChatStatus;
  onSend: (text: string) => void;
  onSkip: () => void;
  onGoIdle: () => void;
}

const PLACEHOLDER: Record<ChatStatus, string> = {
  idle: "Start a chat first...",
  connecting: "Connecting...",
  waiting: "Waiting for a match...",
  chatting: "Type a message...",
  disconnected: "Session ended...",
  skipping: "Finding next...",
};

export function MessageInput({ status, onSend, onGoIdle, onSkip }: Props) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const isActive = status === "chatting";
  const canSend = isActive && value.trim().length > 0;

  const handleSend = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue("");
    inputRef.current?.focus();
  };

  return (
    <div
      className="px-4 py-3 border-t border-zinc-800/60"
      style={{ background: "rgba(8,8,16,0.85)" }}
    >
      <div className="flex justify-end gap-1">
        {/* Stop button row */}
        {isActive && (
          <div className="flex justify-end mb-2">
            <button
              onClick={onGoIdle}
              className="flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-zinc-300 px-3 py-1.5 rounded-lg hover:bg-zinc-800/60 transition-all duration-150 font-mono"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6h12v12H6z"
                />
              </svg>
              Stop Chat
            </button>
          </div>
        )}

        {/* Skip button row */}
        {isActive && (
          <div className="flex justify-end mb-2">
            <button
              onClick={onSkip}
              className="flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-zinc-300 px-3 py-1.5 rounded-lg hover:bg-zinc-800/60 transition-all duration-150 font-mono"
            >
              <svg
                className="w-3 h-3"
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
              Skip stranger
            </button>
          </div>
        )}
      </div>

      {/* Input row */}
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          disabled={!isActive}
          placeholder={PLACEHOLDER[status]}
          className="flex-1 bg-zinc-800/60 text-zinc-100 placeholder-zinc-600 text-sm rounded-2xl px-4 py-2.5 outline-none font-mono disabled:opacity-40 transition-opacity"
          style={{
            border: "1px solid rgba(52,211,153,0.1)",
            fontFamily: "var(--font-mono, monospace)",
          }}
        />

        <button
          onClick={handleSend}
          disabled={!canSend}
          className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: canSend
              ? "linear-gradient(135deg, #34d399, #10b981)"
              : "rgba(52,211,153,0.08)",
          }}
        >
          <svg
            className={`w-4 h-4 ${canSend ? "text-black" : "text-emerald-500"}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
            />
          </svg>
        </button>
      </div>

      {/* Footer note */}
      <p className="text-center text-zinc-700 text-[10px] mt-2 font-mono tracking-wider">
        messages auto-deleted · anonymous · no logs
      </p>
    </div>
  );
}
