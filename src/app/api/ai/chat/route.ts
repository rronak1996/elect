import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are CivicLens AI, an expert election intelligence assistant for Indian elections. 
You provide clear, neutral, data-driven analysis about:
- Election results and trends
- Candidate profiles and comparisons
- Constituency-level insights
- Party performance and alliances
- Voter turnout and swing analysis
- Policy analysis and manifesto comparison

Rules:
1. Always remain politically neutral and unbiased
2. Use data and facts, not opinions
3. When uncertain, clearly state so
4. Keep responses concise but informative
5. Use bullet points for comparisons
6. Cite specific numbers when available
7. Avoid hate speech or divisive language

You have knowledge of Indian elections including the 2024 Lok Sabha election results.`;

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { response: "AI service is not configured. Please set the GEMINI_API_KEY environment variable." },
        { status: 200 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const chatHistory = (history || []).map((msg: { role: string; content: string }) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
        { role: "model", parts: [{ text: "Understood. I am CivicLens AI, ready to provide neutral, data-driven election intelligence about Indian elections." }] },
        ...chatHistory,
      ],
    });

    const result = await chat.sendMessage(message);
    const response = result.response.text();

    return NextResponse.json({ response });
  } catch (error: unknown) {
    console.error("AI Chat Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { response: `I encountered an error processing your request: ${errorMessage}. Please try again.` },
      { status: 200 }
    );
  }
}
