"use client";

import { useState } from "react";

import { ChatForm } from "@/components/chat-form";
import { ChatMessageList } from "@/components/chat-message-list";
import type { ChatMessage } from "@/lib/types/chat";

const starterMessage: ChatMessage = {
  role: "assistant",
  message:
    "Welcome to the Week 1 starter. Ask a simple question about your app.",
};

export function ChatExperience() {
  const [messages, setMessages] = useState<ChatMessage[]>([starterMessage]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSendMessage(rawMessage: string) {
    const message = rawMessage.trim();

    if (!message) {
      setError("Please enter a message before sending.");
      return;
    }

    setError(null);
    setIsSubmitting(true);
    setMessages((current) => [...current, { role: "user", message }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const payload = (await response.json()) as
        | ChatMessage
        | { error?: string };

      if (!response.ok || !("message" in payload)) {
        throw new Error(
          "error" in payload && payload.error
            ? payload.error
            : "The assistant response could not be loaded.",
        );
      }

      setMessages((current) => [...current, payload]);
    } catch (caughtError) {
      const fallback =
        caughtError instanceof Error
          ? caughtError.message
          : "The assistant response could not be loaded.";
      setError(fallback);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="chat-card" aria-labelledby="chat-heading">
      <h2 id="chat-heading">Starter Chat</h2>
      <p className="hero-copy">
        The UI already renders. Students finish the request wiring, improve the
        response experience, and document what Copilot suggested.
      </p>
      <ChatMessageList messages={messages} />
      <ChatForm isSubmitting={isSubmitting} onSubmit={handleSendMessage} />
      <div className="status-row" aria-live="polite">
        <span>
          {isSubmitting ? "Assistant is drafting a response..." : "Ready"}
        </span>
        {error ? <span className="error-text">{error}</span> : null}
      </div>
    </section>
  );
}
