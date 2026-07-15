import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { imageBase64, mimeType, occasion } = await request.json();

    if (!imageBase64 || !mimeType) {
      return NextResponse.json(
        { error: "Image data and MIME type are required." },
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

    const prompt = `You are a professional fashion critic and stylist.
Analyze this outfit photo for suitability for the following occasion: ${occasion || "General Everyday Styling"}.

Respond ONLY with valid JSON. Do not write any explanations or other text. Do not wrap the JSON in markdown code blocks like \`\`\`json. Return a flat JSON object in this format:
{
  "score": 7,
  "verdict": "Good",
  "positives": ["positive comment 1", "positive comment 2"],
  "improvements": ["improvement tip 1", "improvement tip 2"],
  "tip": "one actionable styling tip"
}

Rules:
- score: integer 1–10
- verdict: exactly one of: Excellent / Good / Okay / Needs Work
- positives: 2–3 short items
- improvements: 2–3 short items
- tip: one concise actionable styling tip`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                inline_data: {
                  mime_type: mimeType,
                  data: imageBase64,
                },
              },
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 500,
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini Outfit Rater failed:", errText);
      return NextResponse.json(
        { error: "Failed to analyze outfit." },
        { status: 500 }
      );
    }

    const data = await response.json();
    let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    
    // Clean potential markdown fences in output
    text = text.replace(/```json/gi, "").replace(/```/gi, "").trim();

    try {
      const parsedData = JSON.parse(text);
      return NextResponse.json(parsedData);
    } catch (parseErr) {
      console.error("JSON parse error on text:", text, parseErr);
      return NextResponse.json(
        { error: "AI failed to generate a parseable review. Try again." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Rate outfit handler error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
