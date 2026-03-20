import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ChatExperience } from "@/components/chat-experience";

describe("ChatExperience", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows the input and send button", () => {
    render(<ChatExperience />);

    expect(screen.getByLabelText("Your message")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
  });

  it("renders an assistant response after submit", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        role: "assistant",
        message: "Hello. I can help you get started.",
      }),
    });

    vi.stubGlobal("fetch", fetchMock);

    render(<ChatExperience />);

    await user.type(
      screen.getByLabelText("Your message"),
      "What happens after I click send?",
    );
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(fetchMock).toHaveBeenCalledWith("/api/chat", expect.any(Object));

    await waitFor(() => {
      expect(
        screen.getByText("Hello. I can help you get started."),
      ).toBeInTheDocument();
    });
  });

  it("handles an API error gracefully", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Please enter a message before sending.",
      }),
    });

    vi.stubGlobal("fetch", fetchMock);

    render(<ChatExperience />);

    await user.type(screen.getByLabelText("Your message"), "   test");
    await user.click(screen.getByRole("button", { name: "Send" }));

    await waitFor(() => {
      expect(
        screen.getByText("Please enter a message before sending."),
      ).toBeInTheDocument();
    });
  });
});
