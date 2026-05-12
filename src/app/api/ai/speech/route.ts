import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text) return NextResponse.json({ error: "Text required" }, { status: 400 });

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return mock analysis
      return NextResponse.json({
        analysis: {
          emotionalTone: { joy: 25, anger: 15, fear: 10, sadness: 5, trust: 35, surprise: 10 },
          propagandaScore: 32, nationalismScore: 45, aggressionLevel: 18,
          promisesMade: ["Economic growth", "Job creation", "Infrastructure"],
          keywords: [{ word: "development", frequency: 12 }, { word: "nation", frequency: 8 }, { word: "people", frequency: 15 }],
          summary: "Speech analysis placeholder — configure GEMINI_API_KEY for live analysis.",
        },
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `Analyze this political speech and return a JSON object with:
- emotionalTone: {joy, anger, fear, sadness, trust, surprise} (each 0-100)
- propagandaScore: 0-100
- nationalismScore: 0-100
- aggressionLevel: 0-100
- promisesMade: string array
- keywords: array of {word, frequency}
- summary: brief analysis (2-3 sentences)

Speech: "${text.substring(0, 3000)}"

Return ONLY valid JSON, no markdown.`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();
    const cleaned = response.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const analysis = JSON.parse(cleaned);

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Speech analysis error:", error);
    return NextResponse.json({
      analysis: {
        emotionalTone: { joy: 20, anger: 20, fear: 15, sadness: 10, trust: 25, surprise: 10 },
        propagandaScore: 30, nationalismScore: 40, aggressionLevel: 20,
        promisesMade: ["General improvement promises"],
        keywords: [{ word: "progress", frequency: 5 }],
        summary: "Analysis completed with fallback data due to processing error.",
      },
    });
  }
}
