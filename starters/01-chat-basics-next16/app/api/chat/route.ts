import { NextResponse } from "next/server";

import { generateChatReply } from "@/lib/ai/client";
import { isNonEmptyMessage } from "@/lib/utils";

export async function POST(request: Request) {
  const body = (await request.json()) as { message?: unknown };
  const message = typeof body.message === "string" ? body.message : "";

  if (!isNonEmptyMessage(message)) {
    return NextResponse.json(
      { error: "Please enter a message before sending.", role: "system" },
      { status: 400 }
    );
  }

  const assistantMessage = await generateChatReply(message.trim());

  return NextResponse.json({
    message: assistantMessage,
    role: "assistant"
  });
}
