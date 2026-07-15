import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { imageBase64, mimeType } = await request.json();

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

    const prompt = `You are an expert wardrobe organizer and cataloger.
Analyze this image of a clothing item.
Detect the following details:
- A descriptive, search-friendly Name (e.g., "Oversized Blue Denim Jacket", "White Oxford Cotton Shirt")
- Category (must be exactly one of: Top, Bottom, Dress, Shoes, Accessories, Outerwear)
- Color (the primary color, e.g., "Navy Blue", "White", "Beige")
- Tags (up to 4 lowercase descriptive style tags, e.g., ["casual", "denim", "winter", "layering"])

Respond ONLY with valid JSON. Do not write any explanations. Do not wrap the JSON in markdown code blocks like \`\`\`json. Return a flat JSON object in this format:
{
  "name": "descriptive name",
  "category": "Top / Bottom / Dress / Shoes / Accessories / Outerwear",
  "color": "primary color",
  "tags": ["tag1", "tag2", "tag3", "tag4"]
}`;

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
          temperature: 0.2,
          maxOutputTokens: 300,
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API error:", errText);
      return NextResponse.json(
        { error: "Failed to analyze clothing item." },
        { status: 500 }
      );
    }

    const data = await response.json();
    let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    
    // Clean up potential markdown fences in output
    text = text.replace(/```json/gi, "").replace(/```/gi, "").trim();

    try {
      const parsedData = JSON.parse(text);
      return NextResponse.json(parsedData);
    } catch (parseErr) {
      console.error("JSON parse error on text:", text, parseErr);
      return NextResponse.json(
        { error: "Failed to parse AI output. Try again." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Wardrobe analyze API handler error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
