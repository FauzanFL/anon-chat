import { useState, useRef, useCallback, useEffect } from "react";
import type { ChatStatus, ChatMessage, WebSocketMessage } from "../types/Chat";

const PEER_REPLIES = [
  "haha nice!",
  "interesting...",
  "tell me more!",
  "really?? wow",
  "same tbh",
  "lol fr",
  "no way!",
  "that's wild",
  "agreed 100%",
];

export function useWebSocket(_url?: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [isTyping, setIsTyping] = useState(false);

  // Simulation timers — remove when wiring real WebSocket
  const t1 = useRef<ReturnType<typeof setTimeout>>(0);
  const t2 = useRef<ReturnType<typeof setTimeout>>(0);
  const t3 = useRef<ReturnType<typeof setTimeout>>(0);
  const typingTimer = useRef<ReturnType<typeof setTimeout>>(0);

  // Real WebSocket ref (unused in simulation mode)
  const wsRef = useRef<WebSocket | null>(null);

  const clearTimers = () => {
    clearTimeout(t1.current);
    clearTimeout(t2.current);
    clearTimeout(t3.current);
    clearTimeout(typingTimer.current);
  };

  const resetChat = () => {
    setMessages([]);
    setIsTyping(false);
  };

  const addPeerMessage = useCallback((text: string) => {
    setIsTyping(false);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "peer", text, ts: Date.now() },
    ]);
  }, []);

  // ─── Connect ──────────────────────────────────────────────────────────────
  const connect = useCallback(() => {
    clearTimers();
    resetChat();
    setStatus("connecting");

    wsRef.current = new WebSocket("ws://localhost:8080/ws");

    const timoutTimer = setTimeout(() => {
      if (wsRef.current && wsRef.current.readyState !== WebSocket.OPEN) {
        wsRef.current.close(1000, "Connection timed out");
        setStatus("idle");
      }
    }, 3000);

    wsRef.current.onopen = () => {
      clearTimeout(timoutTimer);
    };

    wsRef.current.onmessage = (e) => {
      const d: WebSocketMessage = JSON.parse(e.data);
      if (d.type === "waiting") setStatus("waiting");
      if (d.type === "matched") setStatus("chatting");
      if (d.type === "message") addPeerMessage(d.text ?? "");
      if (d.type === "partner_left") setStatus("disconnected");
    };

    // t1.current = setTimeout(() => {
    //   setStatus("waiting");
    //   t2.current = setTimeout(() => {
    //     setStatus("chatting");
    //     setTimeout(() => addPeerMessage("hey! how's it going?"), 500);
    //     setTimeout(() => {
    //       setMessages((p) => [
    //         ...p,
    //         {
    //           id: Date.now(),
    //           sender: "me",
    //           text: "pretty good! you?",
    //           ts: Date.now(),
    //         },
    //       ]);
    //     }, 1500);
    //     setTimeout(() => addPeerMessage("same :) where are you from?"), 2600);
    //   }, 2200);
    // }, 1200);
  }, [addPeerMessage]);

  // ─── Disconnect ───────────────────────────────────────────────────────────
  const disconnect = useCallback(() => {
    clearTimers();
    wsRef.current?.close();
    setStatus("disconnected");
  }, []);

  // ─── Skip ─────────────────────────────────────────────────────────────────
  const skip = useCallback(() => {
    clearTimers();
    resetChat();
    setStatus("skipping");
    t1.current = setTimeout(() => connect(), 700);
  }, [connect]);

  // ─── Go idle ──────────────────────────────────────────────────────────────
  const goIdle = useCallback(() => {
    clearTimers();
    resetChat();
    setStatus("idle");
  }, []);

  // ─── Send message ─────────────────────────────────────────────────────────
  const send = useCallback(
    (text: string) => {
      if (status !== "chatting") return;

      wsRef.current?.send(JSON.stringify({ type: "message", text }));
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: "me", text, ts: Date.now() },
      ]);

      // Simulate peer typing then reply
      setIsTyping(true);
      clearTimeout(t3.current);
      clearTimeout(typingTimer.current);

      const delay = 900 + Math.random() * 1000;
      t3.current = setTimeout(() => {
        const reply =
          PEER_REPLIES[Math.floor(Math.random() * PEER_REPLIES.length)];
        addPeerMessage(reply);
      }, delay);

      // Auto-remove typing indicator after delay
      typingTimer.current = setTimeout(() => setIsTyping(false), delay + 100);
    },
    [status, addPeerMessage],
  );

  useEffect(() => () => clearTimers(), []);

  return {
    messages,
    status,
    isTyping,
    connect,
    disconnect,
    skip,
    goIdle,
    send,
  };
}
