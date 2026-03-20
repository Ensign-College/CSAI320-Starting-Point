import OpenAI from "openai";

const defaultModel = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";

export async function generateChatReply(message: string) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return "Hello. I can help you get started.";
  }

  const client = new OpenAI({ apiKey });
  const response = await client.responses.create({
    model: defaultModel,
    input: `You are a concise teaching assistant for a beginner programming class.\nUser message: ${message}`
  });

  const output = response.output_text?.trim();

  return output || "Hello. I can help you get started.";
}
