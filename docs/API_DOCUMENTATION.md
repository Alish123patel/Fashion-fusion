# API Documentation

This document describes the request/response payloads, status codes, and usage specifications for the serverless API endpoints of **Fashion Fusion**.

---

## 1. Wardrobe Auto-Tagging
Analyzes clothes photos and extracts tags, colors, names, and categories.

*   **Endpoint:** `POST /api/wardrobe/analyze`
*   **Headers:** `Content-Type: application/json`
*   **Request Body:**
    ```json
    {
      "imageBase64": "iVBORw0KGgoAAAANSUhEUg...",
      "mimeType": "image/jpeg"
    }
    ```
*   **Success Response (200 OK):**
    ```json
    {
      "name": "Oversized Blue Denim Jacket",
      "category": "Outerwear",
      "color": "Light Blue",
      "tags": ["denim", "casual", "jacket", "layering"]
    }
    ```

---

## 2. AI Outfit Generator
Generates coordinated outfit lists matching climate and style filters, and fetches inspiration photos.

*   **Endpoint:** `POST /api/generate-outfit`
*   **Headers:** `Content-Type: application/json`
*   **Request Body:**
    ```json
    {
      "style": "Minimalist",
      "occasion": "Job Interview",
      "season": "Summer",
      "weather": "Sunny",
      "gender": "Unisex",
      "tempMin": 19,
      "tempMax": 25,
      "mood": "Confident"
    }
    ```
*   **Success Response (200 OK):**
    ```json
    {
      "outfit": {
        "top": "Crisp white cotton Oxford shirt",
        "bottom": "Tailored beige chino trousers",
        "thought": "A neat look representing professionalism.",
        "shoes": "Tan leather loafers",
        "accessories": ["Minimal wrist watch"],
        "stylingTip": "Iron the shirt crisp and wear loafers without socks."
      },
      "outfitName": "Summer Interview Coordinate",
      "category": "WORK WEAR",
      "searchQuery": "minimalist business casual trousers shirt",
      "images": [
        "https://images.unsplash.com/photo-1...",
        "https://images.unsplash.com/photo-2..."
      ]
    }
    ```

---

## 3. Rate My Outfit (Vision Scanner)
Critiques outfit uploads based on appropriateness for a specific occasion.

*   **Endpoint:** `POST /api/rate-outfit`
*   **Headers:** `Content-Type: application/json`
*   **Request Body:**
    ```json
    {
      "imageBase64": "iVBORw0KGgoAAAANSUhEUg...",
      "mimeType": "image/png",
      "occasion": "Cocktail Party"
    }
    ```
*   **Success Response (200 OK):**
    ```json
    {
      "score": 8,
      "verdict": "Excellent",
      "positives": [
        "Color palette matches cocktail vibe perfectly.",
        "Sleek draping creates a sophisticated shape."
      ],
      "improvements": [
        "A metallic silver clutch would elevate the contrast.",
        "Consider thin strap heels instead of heavy boots."
      ],
      "tip": "Swap the bulky shoulder bag for a minimal sleek clutch."
    }
    ```

---

## 4. AI Chat Stylist
Consults with the Fuse styling persona.

*   **Endpoint:** `POST /api/chat-stylist`
*   **Headers:** `Content-Type: application/json`
*   **Request Body:**
    ```json
    {
      "messages": [
        { "role": "user", "content": "How do I style olive green pants?" }
      ]
    }
    ```
*   **Success Response (200 OK):**
    ```json
    {
      "reply": "Olive green pants work wonderfully as a neutral! Pair them with a crisp white crewneck tee and a sand-colored overshirt. Complete the look with clean white leather sneakers for a modern, relaxed aesthetic. You could also style them with a navy knit sweater for cooler days."
    }
    ```

---

## 5. Trending Styles
Fetches the 6 curated fashion trends cached for 1 hour.

*   **Endpoint:** `GET /api/trending`
*   **Request Body:** None
*   **Success Response (200 OK):**
    ```json
    [
      {
        "name": "Quiet Luxury",
        "description": "Understated elegance, premium neutral palettes, and refined minimal fabrics.",
        "images": [
          "https://images.unsplash.com/photo-1...",
          "https://images.unsplash.com/photo-2...",
          "https://images.unsplash.com/photo-3..."
        ]
      }
    ]
    ```
