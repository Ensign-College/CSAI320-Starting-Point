export type ChatRole = "assistant" | "user";

export type ChatMessage = {
  role: ChatRole;
  message: string;
};
