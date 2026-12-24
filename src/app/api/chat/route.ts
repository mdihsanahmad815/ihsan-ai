
import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const formattedMessages = messages.map(
      (m: { role: "user" | "assistant"; text: string }) => ({
        role: m.role,
        content: m.text,
      })
    );

    const result = streamText({
      model: openai("gpt-4.1-mini"),
      system:
        "You are IHSAИ AI, a helpful AI assistant. Reply in the language the user uses.",
      messages: formattedMessages,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}

