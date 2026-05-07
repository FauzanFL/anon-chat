import { AppHeader } from "../components/AppHeader";
import { ChatCard } from "../components/ChatCard";
// import { StatsBar } from "../components/StatsBar";
import { Background } from "../components/Background";
import { useWebSocket } from "../hooks/useWebSocket";

export function ChatPage() {
  const {
    messages,
    status,
    isTyping,
    connect,
    disconnect: _disconnect,
    skip,
    goIdle,
    send,
  } = useWebSocket("ws://localhost:8080/ws");

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center gap-4 p-4 overflow-hidden">
      {/* Decorative background */}
      <Background />

      {/* Content — sits above background */}
      <div className="relative z-10 w-full flex flex-col items-center gap-4">
        <AppHeader status={status} />

        <ChatCard
          status={status}
          messages={messages}
          isTyping={isTyping}
          onStart={connect}
          onSkip={skip}
          onGoIdle={goIdle}
          onSend={send}
        />

        {/* <StatsBar /> */}
      </div>
    </div>
  );
}
