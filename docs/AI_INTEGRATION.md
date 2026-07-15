# AI Integration Guide

This document details the configuration, prompt engineering, and parsing strategies for the **Gemini 1.5 Flash** models integrated into **Fashion Fusion**.

---

## 1. API Endpoint and Invocation Model
We communicate with Gemini 1.5 Flash directly using REST calls rather than heavy SDK packages to optimize edge compile times and keep code clean:

- **Endpoint URL:** `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`
- **Method:** `POST`
- **Headers:** `Content-Type: application/json`

---

## 2. Base64 Vision Payload Format
For image analysis (Auto-Tagging and Outfit Rating), base64 images are sent inline within the JSON payload:

```json
{
  "contents": [
    {
      "parts": [
        {
          "inline_data": {
            "mime_type": "image/jpeg",
            "data": "/9j/4AAQSkZJRgABAQEA..."
          }
        },
        {
          "text": "Identify clothes tags and color name..."
        }
      ]
    }
  ]
}
```

---

## 3. Parsing Safeguard (Strict JSON Fencing)
Gemini models frequently wrap code responses inside Markdown code blocks (e.g. ` ```json ... ``` `). Sending this raw text directly to `JSON.parse` will crash the server.

To guarantee parsing safety, we execute a custom regex cleanser on all returned text:
```typescript
let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
// Clean potential markdown fences in output
text = text.replace(/```json/gi, "").replace(/```/gi, "").trim();
const parsedData = JSON.parse(text);
```

---

## 4. Prompt Engineering & JSON Constraints
All generative endpoints enforce strict JSON structure prompts to ensure the model responds ONLY with parseable JSON objects.

### Example System Instructions for AI Auto-Tagging:
```text
Respond ONLY with valid JSON. Do not write any explanations. Do not wrap the JSON in markdown code blocks. Return a flat JSON object in this format:
{
  "name": "descriptive name",
  "category": "Top / Bottom / Dress / Shoes / Accessories / Outerwear",
  "color": "primary color",
  "tags": ["tag1", "tag2", "tag3", "tag4"]
}
```
Using a low `temperature: 0.2` (for classification/vision) or `temperature: 0.7` (for outfit recommendations) guarantees highly predictable schemas.
