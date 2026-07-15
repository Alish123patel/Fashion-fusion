import { NextResponse } from "next/server";

const TRENDS = [
  {
    name: "Quiet Luxury",
    query: "quiet luxury minimal fashion neutral",
    description: "Understated elegance, premium neutral palettes, and refined minimal fabrics.",
  },
  {
    name: "Coastal Grandmother",
    query: "coastal grandmother linen resort wear",
    description: "Relaxed linen coordinates, ocean-inspired tones, and chic casual resort wear.",
  },
  {
    name: "Corporate Chic",
    query: "corporate chic tailored blazer office",
    description: "Tailored structures, relaxed power blazers, and modern sophisticated workwear.",
  },
  {
    name: "Y2K Revival",
    query: "y2k fashion 2000s revival streetwear",
    description: "Nostalgic denim, shiny textures, cargo pockets, and energetic Gen-Z street styles.",
  },
  {
    name: "Boho Modern",
    query: "modern bohemian fashion editorial",
    description: "Flowing artistic shapes, earthy tones, layered garments, and contemporary bohemian vibes.",
  },
  {
    name: "Streetwear Luxe",
    query: "streetwear luxury high fashion urban",
    description: "High-low city garments, statement sneakers, oversized graphic tees, and luxury accessories.",
  },
];

// Simple in-memory cache
let cachedTrends: unknown = null;
let lastCacheTime = 0;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

export async function GET() {
  try {
    const now = Date.now();
    
    // Return cached results if fresh
    if (cachedTrends && now - lastCacheTime < CACHE_DURATION) {
      return NextResponse.json(cachedTrends);
    }

    const unsplashKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;
    if (!unsplashKey) {
      // Fallback if no API key is set
      const fallbackTrends = TRENDS.map((t: { name: string; query: string; description: string }) => ({
        ...t,
        images: [
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=500&auto=format&fit=crop&q=80",
        ],
      }));
      return NextResponse.json(fallbackTrends);
    }

    // Fetch images for all trends in parallel
    const trendPromises = TRENDS.map(async (trend) => {
      try {
        const query = encodeURIComponent(trend.query);
        const res = await fetch(
          `https://api.unsplash.com/search/photos?query=${query}&per_page=3&orientation=portrait`,
          {
            headers: {
              Authorization: `Client-ID ${unsplashKey}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error(`Unsplash returned status ${res.status}`);
        }

        const data = await res.json();
        const images = data.results.map((img: { urls: { regular: string } }) => img.urls.regular);
        
        return {
          name: trend.name,
          description: trend.description,
          images: images.length >= 3 ? images : [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=500&auto=format&fit=crop&q=80",
          ],
        };
      } catch (err) {
        console.error(`Failed to fetch images for trend ${trend.name}:`, err);
        return {
          name: trend.name,
          description: trend.description,
          images: [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=500&auto=format&fit=crop&q=80",
          ], // Fallback
        };
      }
    });

    const results = await Promise.all(trendPromises);
    
    // Save to cache
    cachedTrends = results;
    lastCacheTime = now;

    return NextResponse.json(results);
  } catch (error) {
    console.error("Trending API handler error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
