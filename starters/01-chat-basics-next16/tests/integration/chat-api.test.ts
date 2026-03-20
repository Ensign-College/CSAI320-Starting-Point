import { POST } from "@/app/api/chat/route";
import { generateChatReply } from "@/lib/ai/client";

vi.mock("@/lib/ai/client", () => ({
  generateChatReply: vi.fn(),
}));

describe("POST /api/chat", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the expected response shape", async () => {
    vi.mocked(generateChatReply).mockResolvedValueOnce(
      "Hello. I can help you get started.",
    );

    const request = new Request("http://localhost:3000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: "How does this app work?" }),
    });

    const response = await POST(request);
    const payload = (await response.json()) as {
      message: string;
      role: string;
    };

    expect(response.status).toBe(200);
    expect(payload).toEqual({
      message: "Hello. I can help you get started.",
      role: "assistant",
    });
    expect(generateChatReply).toHaveBeenCalledWith("How does this app work?");
  });

  it("rejects empty input with a clear message", async () => {
    const request = new Request("http://localhost:3000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: "   " }),
    });

    const response = await POST(request);
    const payload = (await response.json()) as { error: string };

    expect(response.status).toBe(400);
    expect(payload.error).toContain("Please enter a message");
    expect(generateChatReply).not.toHaveBeenCalled();
  });
});
