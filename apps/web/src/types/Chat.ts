export type ChatStatus =
  | "idle"
  | "connecting"
  | "waiting"
  | "chatting"
  | "disconnected"
  | "skipping";

export type MessageSender = "me" | "peer";

export interface ChatMessage {
  id: number;
  sender: MessageSender;
  text: string;
  ts: number;
}

export interface StatusConfig {
  pillClass: string;
  dotClass: string;
  label: string;
  sessionLabel: string;
}

export interface WebSocketMessage {
  type: "matched" | "message" | "partner_left" | "waiting" | "skip";
  text?: string;
  session_id?: string;
}
