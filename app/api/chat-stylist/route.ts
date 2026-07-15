import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const systemInstruction = `You are Fuse, a warm and knowledgeable AI fashion stylist for Fashion Fusion.
Help users with outfit choices, styling tips, occasion dressing, color coordination, and fashion trends.
Be concise (3–5 sentences max), friendly, and practical. Never judgmental.
Always offer alternatives. Use fashion terminology naturally.
Speak directly to the user.`;

    // Map message roles for Gemini API (Gemini uses 'user' and 'model')
    const formattedContents = messages.slice(-12).map((msg: { role: string; content: string }) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: formattedContents,
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 500,
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini Chat Stylist failed:", errText);
      return NextResponse.json(
        { error: "Failed to generate response from stylist." },
        { status: 500 }
      );
    }

    const data = await response.json();
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't process that styling question. Could you try rephrasing it?";

    return NextResponse.json({ reply: replyText.trim() });
  } catch (error) {
    console.error("Chat stylist handler error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
