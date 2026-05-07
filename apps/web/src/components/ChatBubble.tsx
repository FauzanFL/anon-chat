import type { ChatMessage } from "../types/Chat";

interface Props {
  message: ChatMessage;
  isNew?: boolean;
}

export function ChatBubble({ message, isNew }: Props) {
  const isMe = message.sender === "me";

  return (
    <div
      className={`flex ${isMe ? "justify-end" : "justify-start items-end gap-2"}`}
      style={
        isNew
          ? { animation: "bubbleIn 0.28s cubic-bezier(0.34,1.56,0.64,1) both" }
          : undefined
      }
    >
      {/* Peer avatar */}
      {!isMe && (
        <div className="w-6 h-6 rounded-full bg-linear-to-br from-violet-600 to-fuchsia-600 shrink-0 flex items-center justify-center mb-0.5">
          <span className="text-[9px] font-bold text-white">?</span>
        </div>
      )}

      {/* Bubble */}
      <div
        className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed wrap-break-words ${
          isMe
            ? "bg-emerald-500 text-white rounded-br-sm"
            : "bg-zinc-800 text-zinc-100 rounded-bl-sm"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}
