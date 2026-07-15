import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const {
      occasion,
      style,
      season,
      weather,
      gender,
      tempMin,
      tempMax,
      mood,
    } = await request.json();

    // 1. Validation
    if (!occasion || !style || !season || !weather || !gender) {
      return NextResponse.json(
        { error: "Required filters are missing." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    let outfitData: any = null;

    if (geminiKey) {
      // 2. Build Gemini Prompt
      const prompt = `You are an expert fashion stylist. Generate a complete, premium outfit recommendation based on the following metrics:
Occasion: ${occasion}
Style: ${style}
Season: ${season}
Weather: ${weather}
Gender: ${gender}
Temperature Range: ${tempMin ?? 15}°C to ${tempMax ?? 25}°C
User Mood: ${mood || "Confident"}

Respond ONLY with valid JSON. Do not write any explanations or other text. Do not wrap the JSON in markdown code blocks like \`\`\`json. Return a flat JSON object in this format:
{
  "outfit": {
    "top": "description of recommended top",
    "bottom": "description of recommended bottom",
    "shoes": "description of recommended shoes",
    "accessories": ["accessory 1", "accessory 2"],
    "colors": ["color1", "color2", "color3"],
    "stylingTip": "one actionable tip matching the mood and weather"
  },
  "outfitName": "descriptive name for this combination",
  "category": "e.g. CASUAL WEAR, WORK WEAR, FORMAL EVENT",
  "searchQuery": "3-5 word search query to find this type of outfit on Unsplash"
}`;

      const geminiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`;

      try {
        // 3. Call Gemini
        const geminiRes = await fetch(geminiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }],
              },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 600,
            },
          }),
        });

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          let text = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || "";
          
          // Clean markdown fences
          text = text.replace(/```json/gi, "").replace(/```/gi, "").trim();

          try {
            outfitData = JSON.parse(text);
          } catch (parseErr) {
            console.error("Failed to parse Gemini outfit response, will use fallback:", text, parseErr);
          }
        } else {
          const errText = await geminiRes.text();
          console.warn("Gemini API returned error status, using fallback:", geminiRes.status, errText);
        }
      } catch (geminiErr) {
        console.error("Gemini fetch exception, using fallback:", geminiErr);
      }
    } else {
      console.warn("Gemini API key is not configured, using fallback.");
    }

    // 4. Fallback to Local Rule-Based Generator if API failed or parsed data is invalid
    if (!outfitData || !outfitData.outfit || !outfitData.outfit.top) {
      console.log("Using local style rule matching engine for generation...");
      outfitData = generateFallbackOutfit(
        style,
        occasion,
        season,
        weather,
        gender,
        tempMin ?? 15,
        tempMax ?? 25,
        mood || "Confident"
      );
    }

    // 5. Call Unsplash to fetch inspiration images
    let images: string[] = [];
    const unsplashKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;
    const query = encodeURIComponent(outfitData.searchQuery || `${style} ${occasion} outfit ${gender}`);
    
    if (unsplashKey) {
      try {
        const unsplashRes = await fetch(
          `https://api.unsplash.com/search/photos?query=${query}&per_page=4&orientation=portrait`,
          {
            headers: {
              Authorization: `Client-ID ${unsplashKey}`,
            },
          }
        );

        if (unsplashRes.ok) {
          const unsplashData = await unsplashRes.json();
          images = unsplashData.results.map((img: { urls: { regular: string } }) => img.urls.regular);
        } else {
          console.error("Unsplash returned error status:", unsplashRes.status);
        }
      } catch (unsplashErr) {
        console.error("Unsplash fetch exception:", unsplashErr);
      }
    }

    return NextResponse.json({
      ...outfitData,
      images: images.length > 0 ? images : [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&auto=format&fit=crop&q=80",
      ], // Graceful placeholder fallback
    });
  } catch (error) {
    console.error("Generate outfit handler error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

// Highly customized rule-based styling fallback engine
function generateFallbackOutfit(
  style: string,
  occasion: string,
  season: string,
  weather: string,
  gender: string,
  tempMin: number,
  tempMax: number,
  mood: string
) {
  let top = "Classic crewneck cotton t-shirt";
  let bottom = "Straight-leg denim jeans";
  let shoes = "Minimalist white leather sneakers";
  let accessories = ["Classic silver watch", "Sleek sunglasses"];
  let colors = ["Classic White", "Indigo Blue", "Heather Grey"];
  let stylingTip = "Keep the fit clean and simple. Sometimes basic coordinates stand out the most when paired with confidence.";
  let outfitName = `${style} ${occasion} Essentials`;
  let category = "CASUAL WEAR";
  let searchQuery = `${gender} ${style} ${occasion} outfit`;

  // Determine Category based on Occasion
  if (["Job Interview", "Corporate Meeting"].includes(occasion)) {
    category = "FORMAL WEAR";
    outfitName = `Executive ${style} Silhouette`;
  } else if (["Wedding Guest", "Cocktail Party", "Date Night"].includes(occasion)) {
    category = "SPECIAL OCCASION";
    outfitName = `Elegant ${style} Ensemble`;
  } else if (occasion === "Gym / Workout") {
    category = "ACTIVE WEAR";
    outfitName = `Athletic ${style} Fit`;
  } else if (["Travel / Flight", "Music Festival"].includes(occasion)) {
    category = "STREET WEAR";
    outfitName = `Festival ${style} Coordinates`;
  }

  // Adjust style & items
  if (style === "Sporty" || occasion === "Gym / Workout") {
    top = gender === "Men" ? "Moisture-wicking athletic tank top" : "Fitted athletic crop top or sports bra";
    bottom = gender === "Men" ? "Lightweight training shorts with zip pockets" : "High-waisted compression leggings";
    shoes = "Cushioned running shoes or performance trainers";
    accessories = ["Fitness smartwatch", "Breathable sports cap", "Gym shaker bottle"];
    colors = ["Charcoal Grey", "Electric Blue", "Neon Green"];
    stylingTip = `Style your athletic fit with crew socks pulled straight up and a high ponytail or sporty cap for a high-energy, ${mood.toLowerCase()} workout session.`;
  } else if (style === "Glamorous" || category === "SPECIAL OCCASION") {
    if (gender === "Women") {
      top = "Elegant silk wrap-blouse with puff sleeves";
      bottom = "Matching satin midi skirt or tailored wide-leg trousers";
      shoes = "Pointed-toe strappy stiletto heels";
    } else {
      top = "Premium slim-fit linen button-down shirt";
      bottom = "Tailored lightweight wool trousers";
      shoes = "Polished leather double-monk strap shoes";
    }
    accessories = ["Statement gold chain necklace", "Premium leather clutch bag", "Designer perfume"];
    colors = ["Emerald Green", "Champagne Gold", "Rich Onyx"];
    stylingTip = `Elevate this ${mood.toLowerCase()} outfit by styling your hair in a sleek look and using matching metal accents for your jewelry and buckles.`;
  } else if (style === "Cozy" || style === "Misty" || ["Winter", "Autumn"].includes(season) || ["Rainy", "Thunderstorms", "Foggy"].includes(weather)) {
    top = "Oversized heavy-knit cable sweater or premium fleece hoodie";
    bottom = "Comfortable fleece-lined joggers or relaxed-fit corduroy pants";
    shoes = "Water-resistant suede chelsea boots or chunky hiking trainers";
    accessories = ["Thick cashmere knit scarf", "Ribbed beanie hat", "Insulated travel mug"];
    colors = ["Warm Oatmeal", "Forest Green", "Earth Burgundy"];
    stylingTip = `Keep warm and ${mood.toLowerCase()} by layering a neutral long-sleeve tee underneath your knitwear. A half-tuck adds instant structure.`;
  } else if (style === "Classic" || category === "FORMAL WEAR") {
    if (gender === "Women") {
      top = "Tailored linen blazer over a clean silk camisole";
      bottom = "High-rise pleated smart trousers";
      shoes = "Classic leather slingback flats or low block heels";
    } else {
      top = "Pressed oxford cotton button-down shirt";
      bottom = "Tailored slim-fit chinos";
      shoes = "Classic brown leather loafers";
    }
    accessories = ["Minimalist silver dial watch", "Saffiano leather belt", "Slim briefcase"];
    colors = ["Classic Navy", "Off-White", "Chestnut Tan"];
    stylingTip = `For this classic look, ensure the sleeve lengths are tailored. Pair with a structured belt that matches your shoes to project a ${mood.toLowerCase()} image.`;
  } else {
    // Basic / Casual Outing / Default
    if (gender === "Women") {
      top = "Ribbed cotton square-neck long sleeve tee";
      bottom = "High-waisted relaxed mom jeans";
      shoes = "Minimalist white canvas sneakers";
    } else {
      top = "Heavyweight organic cotton crewneck t-shirt";
      bottom = "Straight-leg medium-wash denim jeans";
      shoes = "Retro-style suede court sneakers";
    }
    accessories = ["Canvas tote bag", "Simple silver pendant chain", "Retro wire-frame sunglasses"];
    colors = ["Pure White", "Vintage Blue Denim", "Sage Green"];
    stylingTip = `A relaxed style with a slight cuff on the jeans makes this casual outfit feel effortlessly intentional. Perfect for a ${mood.toLowerCase()} day out.`;
  }

  return {
    outfit: {
      top,
      bottom,
      shoes,
      accessories,
      colors,
      stylingTip,
    },
    outfitName,
    category,
    searchQuery,
  };
}
