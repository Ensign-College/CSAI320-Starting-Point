import { ChatExperience } from "@/components/chat-experience";

export default function HomePage() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "CSAI320 Chat Starter";

  return (
    <main className="page-shell">
      <section className="hero-card">
        <p className="eyebrow">Week 1 · Build Your First AI Feature</p>
        <h1>{appName}</h1>
        <p className="hero-copy">
          Send one message, trace the request flow, and verify that the UI can
          render an assistant response.
        </p>
      </section>
      <ChatExperience />
    </main>
  );
}
