"use client";

import { useState, type FormEvent } from "react";

type ChatFormProps = {
  isSubmitting: boolean;
  onSubmit: (message: string) => Promise<void>;
};

export function ChatForm({ isSubmitting, onSubmit }: ChatFormProps) {
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit(message);
    setMessage("");
  }

  return (
    <form className="chat-form" onSubmit={handleSubmit}>
      <label htmlFor="chat-message">Your message</label>
      <textarea
        id="chat-message"
        name="message"
        placeholder="Ask a question about your Week 1 app..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
      <button
        disabled={isSubmitting || message.trim().length === 0}
        type="submit"
      >
        {isSubmitting ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
