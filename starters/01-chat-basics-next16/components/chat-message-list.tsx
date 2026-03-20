import type { ChatMessage } from "@/lib/types/chat";

type ChatMessageListProps = {
  messages: ChatMessage[];
};

export function ChatMessageList({ messages }: ChatMessageListProps) {
  if (messages.length === 0) {
    return <p className="empty-state">No messages yet.</p>;
  }

  return (
    <div className="chat-message-list">
      {messages.map((message, index) => (
        <article
          key={`${message.role}-${index}`}
          className="chat-message"
          data-role={message.role}
        >
          <span className="message-role">{message.role}</span>
          <div>{message.message}</div>
        </article>
      ))}
    </div>
  );
}
