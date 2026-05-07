import { useEffect, useRef } from "react";
import type { ChatMessage } from "../types/Chat";
import { TypingIndicator } from "./TypingIndicator";
import { ChatBubble } from "./ChatBubble";
interface Props {
  messages: ChatMessage[];
  isTyping: boolean;
}

export function ChatMessages({ messages, isTyping }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div
      className="absolute inset-0 overflow-y-auto px-4 py-4 flex flex-col gap-2.5"
      style={{
        scrollbarWidth: "thin",
        scrollbarColor: "rgba(52,211,153,0.15) transparent",
      }}
    >
      {/* System notice */}
      <div className="flex justify-center mb-1">
        <span
          className="text-[10px] px-3 py-1 rounded-full font-mono border tracking-wider"
          style={{
            background: "rgba(6,40,25,0.6)",
            color: "#34d399",
            borderColor: "rgba(52,211,153,0.15)",
          }}
        >
          stranger connected · chat is ephemeral
        </span>
      </div>

      {/* Messages */}
      {messages.map((msg, i) => (
        <ChatBubble
          key={msg.id}
          message={msg}
          isNew={i >= messages.length - 2}
        />
      ))}

      {/* Typing indicator */}
      {isTyping && <TypingIndicator />}

      <div ref={bottomRef} />
    </div>
  );
}
