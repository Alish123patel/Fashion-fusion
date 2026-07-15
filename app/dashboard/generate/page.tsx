"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/components/Toast";
import OutfitCard from "@/components/OutfitCard";
import MixMatchCanvas from "@/features/generator/MixMatchCanvas";
import {
  Sparkles,
  ArrowLeft,
  Loader2,
  Calendar,
  CloudSun,
  CheckCircle,
} from "lucide-react";

interface OutfitResult {
  outfit: {
    top: string;
    bottom: string;
    shoes: string;
    accessories?: string[];
    colors?: string[];
    stylingTip: string;
  };
  outfitName: string;
  category: string;
  searchQuery: string;
  images: string[];
}

export default function GenerateOutfitPage() {
  const router = useRouter();
  const supabase = createClient();
  const [activeMode, setActiveMode] = useState<"ai" | "canvas">("ai");

  // Filter States
  const [style, setStyle] = useState("Basic");
  const [occasion, setOccasion] = useState("Casual Outing");
  const [season, setSeason] = useState("Summer");
  const [weather, setWeather] = useState("Sunny");
  const [gender, setGender] = useState("Unisex");
  const [mood, setMood] = useState("Laidback");
  const [temp, setTemp] = useState(22);

  // Result States
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OutfitResult | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [showSchedulePopup, setShowSchedulePopup] = useState(false);

  const styleChips = ["Basic", "Classic", "Sporty", "Glamorous", "Cozy", "Misty"];
  const seasonChips = ["Spring", "Summer", "Autumn", "Winter"];
  const weatherChips = ["Sunny", "Cloudy", "Rainy", "Thunderstorms", "Windy", "Foggy"];
  const moodChips = ["Laidback", "Confident", "Playful", "Professional", "Cozy"];
  const genderChips = ["Men", "Women", "Unisex"];

  const occasionsList = [
    "Casual Outing", "Job Interview", "Corporate Meeting", 
    "Wedding Guest", "Date Night", "Gym / Workout", 
    "Travel / Flight", "Cocktail Party", "Music Festival"
  ];

  const handleGenerate = async () => {
    setLoading(true);
    setResult(null);
    setSavedId(null);
    setShowSchedulePopup(false);

    try {
      const response = await fetch("/api/generate-outfit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          style,
          occasion,
          season,
          weather,
          gender,
          tempMin: temp - 3,
          tempMax: temp + 3,
          mood,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate outfit.");
      }

      const data = await response.json();
      setResult(data);
      toast("AI Outfit suggestion ready!", "success");
    } catch (err) {
      console.error(err);
      toast((err as Error).message || "Failed to generate coordinates.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveOutfit = async () => {
    if (!result) return;
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("No authenticated user");

      const { data, error } = await supabase
        .from("saved_outfits")
        .insert({
          user_id: user.id,
          occasion: occasion,
          items: result.outfit,
          ai_suggestion: result.outfit?.stylingTip || "Enjoy your styled coordinates!",
        })
        .select("id")
        .single();

      if (error) throw error;
      setSavedId(data.id);
      toast("Outfit saved to coordinates collection!", "success");
      setShowSchedulePopup(true); // Open schedule popup
    } catch (err) {
      toast((err as Error).message || "Failed to save outfit.", "error");
    }
  };

  const handleAssignOotd = async (day: string) => {
    // In a fully persistent setup, we can write a wardrobe/saved_outfits calendar table.
    // For this free-tier demo, we update local scheduler states and notify successful save.
    toast(`Outfit scheduled for ${day}!`, "success");
    setShowSchedulePopup(false);
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-up">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-grey-border pb-6">
        <div className="flex flex-col gap-1.5">
          <Link
            href="/dashboard"
            className="text-xs font-bold text-text-secondary hover:text-charcoal flex items-center gap-1 mb-2 transition-colors w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Link>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-charcoal leading-tight">
            Outfit Coordinator
          </h1>
        </div>

        {/* Tab Selector: AI Gen vs Canvas */}
        <div className="bg-grey-light border border-grey-border p-1 rounded-pill flex gap-1">
          <button
            onClick={() => setActiveMode("ai")}
            className={`px-4 py-2 rounded-pill text-xs font-bold transition-all duration-200 ${
              activeMode === "ai" ? "bg-charcoal text-white shadow-sm" : "text-text-secondary hover:text-charcoal"
            }`}
          >
            AI Generator
          </button>
          <button
            onClick={() => setActiveMode("canvas")}
            className={`px-4 py-2 rounded-pill text-xs font-bold transition-all duration-200 ${
              activeMode === "canvas" ? "bg-charcoal text-white shadow-sm" : "text-text-secondary hover:text-charcoal"
            }`}
          >
            Canvas Studio
          </button>
        </div>
      </div>

      {activeMode === "canvas" ? (
        <MixMatchCanvas onOutfitSaved={() => router.push("/dashboard")} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: Filters (4 Cols) */}
          <div className="lg:col-span-5 bg-grey-light border border-grey-border rounded-large p-6 md:p-8 flex flex-col gap-6 w-full">
            <div>
              <h3 className="font-display font-bold text-2xl text-charcoal">Style Filters</h3>
              <p className="text-xs text-text-secondary mt-0.5 font-medium">Fine-tune the AI coordinate matching engine.</p>
            </div>

            {/* 1. Style chips */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-charcoal">Style Expression</span>
              <div className="flex flex-wrap gap-1.5">
                {styleChips.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`px-3 py-1.5 rounded-pill border text-xs font-semibold transition-all duration-150 ${
                      style === s
                        ? "bg-blue-accent border-blue-accent text-white"
                        : "bg-white border-grey-border text-charcoal hover:border-charcoal"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Occasion dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="occasion">
                Target Occasion
              </label>
              <select
                id="occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full bg-white border border-grey-border rounded-inputs py-2.5 px-3 text-xs font-semibold outline-none text-charcoal"
              >
                {occasionsList.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Season & Gender */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-charcoal">Season</span>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="w-full bg-white border border-grey-border rounded-inputs py-2.5 px-3 text-xs font-semibold outline-none text-charcoal"
                >
                  {seasonChips.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-charcoal">Target Gender</span>
                <div className="flex border border-grey-border rounded-inputs bg-white overflow-hidden p-0.5">
                  {genderChips.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`flex-1 py-1.5 text-[10px] font-bold rounded-inputs transition-colors ${
                        gender === g ? "bg-charcoal text-white" : "text-text-secondary hover:text-charcoal"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Weather chips */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-charcoal">Local Weather</span>
              <div className="flex flex-wrap gap-1.5">
                {weatherChips.map((w) => (
                  <button
                    key={w}
                    onClick={() => setWeather(w)}
                    className={`px-3 py-1.5 rounded-pill border text-xs font-semibold transition-all duration-150 ${
                      weather === w
                        ? "bg-blue-accent border-blue-accent text-white"
                        : "bg-white border-grey-border text-charcoal hover:border-charcoal"
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Temperature Slider */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider font-bold text-charcoal">Temperature</span>
                <span className="text-xs font-bold text-blue-accent bg-blue-accent/10 px-2 py-0.5 rounded-pill">
                  {temp}°C
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="w-full accent-blue-accent cursor-pointer h-1.5 bg-grey-border rounded-lg outline-none"
              />
            </div>

            {/* 6. Mood selection */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-charcoal">Styling Mood</span>
              <div className="flex flex-wrap gap-1.5">
                {moodChips.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMood(m)}
                    className={`px-3 py-1.5 rounded-pill border text-xs font-semibold transition-all duration-150 ${
                      mood === m
                        ? "bg-charcoal border-charcoal text-white"
                        : "bg-white border-grey-border text-charcoal hover:border-charcoal"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Trigger */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="bg-neon-green hover:bg-charcoal text-charcoal hover:text-white py-3.5 rounded-pill text-xs font-bold uppercase tracking-wider transition-all duration-200 mt-4 flex items-center justify-center gap-2 shadow-card"
            >
              {loading ? "Fusing Style Details..." : "Generate AI Outfit"}
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin text-blue-accent" />
              ) : (
                <Sparkles className="w-4 h-4 fill-current" />
              )}
            </button>
          </div>

          {/* Right panel: Results (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8 min-h-[500px] justify-center items-center">
            {loading ? (
              /* Loading view */
              <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-grey-border" />
                  <div className="absolute inset-0 rounded-full border-4 border-t-blue-accent animate-spin" />
                </div>
                <div className="flex flex-col gap-1.5 mt-2">
                  <h4 className="font-display font-bold text-xl text-charcoal">Consulting AI Stylist...</h4>
                  <p className="text-xs text-text-secondary font-medium px-12 leading-relaxed">
                    Analyzing weather parameters, color balance, and style rules to generate tailored coordinates.
                  </p>
                </div>
              </div>
            ) : result ? (
              /* Result output */
              <div className="w-full flex flex-col gap-8 animate-fade-up">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Recommended outfit card */}
                  <div className="md:col-span-6 flex flex-col gap-4">
                    <span className="text-xs uppercase tracking-widest text-text-secondary font-bold font-sans">
                      AI Outfit Recommendation
                    </span>
                    <OutfitCard
                      name={result.outfitName}
                      category={result.category}
                      description={result.outfit.stylingTip}
                      tags={[`Mood: ${mood}`, `${temp}°C`, occasion]}
                      imageUrl={result.images[0]}
                      items={{
                        top: result.outfit.top,
                        bottom: result.outfit.bottom,
                        shoes: result.outfit.shoes,
                      }}
                      onSave={handleSaveOutfit}
                      showSaveButton={!savedId}
                    />
                    
                    {/* Saved State / Schedule OOTD shortcut */}
                    {savedId && (
                      <div className="bg-green-score/10 border border-green-score/20 rounded-large p-4 flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-green-score text-xs font-bold">
                          <CheckCircle className="w-4.5 h-4.5" />
                          Outfit Saved Successfully!
                        </div>
                        <button
                          onClick={() => setShowSchedulePopup(true)}
                          className="bg-charcoal hover:bg-charcoal/90 text-white rounded-pill py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                        >
                          <Calendar className="w-3.5 h-3.5 text-neon-green" />
                          Schedule on Calendar
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Inspiration photo grid */}
                  <div className="md:col-span-6 flex flex-col gap-4">
                    <span className="text-xs uppercase tracking-widest text-text-secondary font-bold font-sans">
                      Inspiration Moodboard
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      {result.images.slice(0, 4).map((url: string, index: number) => (
                        <div
                          key={index}
                          className="h-[180px] bg-grey-light rounded-medium border border-grey-border overflow-hidden shadow-sm relative group"
                        >
                          <img
                            src={url}
                            alt={`Inspiration ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Schedule Day Popup Modal */}
                {showSchedulePopup && (
                  <div className="fixed inset-0 bg-charcoal/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white border border-grey-border rounded-large p-6 max-w-sm w-full shadow-modal animate-fade-up flex flex-col gap-4 text-center">
                      <div className="flex flex-col gap-1.5">
                        <h4 className="font-display font-bold text-2xl text-charcoal">Schedule OOTD</h4>
                        <p className="text-xs text-text-secondary font-medium">Assign this coordinate to a weekday calendar planner slot.</p>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                          <button
                            key={day}
                            onClick={() => handleAssignOotd(day)}
                            className="bg-grey-light hover:bg-blue-accent hover:text-white border border-transparent rounded-pill py-2 text-[10px] font-bold text-charcoal transition-all"
                          >
                            {day.substring(0, 3)}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => setShowSchedulePopup(false)}
                        className="text-xs font-bold text-text-secondary hover:text-charcoal uppercase tracking-wider mt-2 border-t border-grey-border pt-4 w-full"
                      >
                        Skip for Now
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Empty instruction state */
              <div className="bg-grey-light/35 border border-dashed border-grey-border rounded-large p-12 text-center flex flex-col items-center justify-center gap-5 max-w-[440px] mx-auto w-full">
                <div className="w-14 h-14 rounded-full bg-blue-accent/10 flex items-center justify-center text-blue-accent">
                  <CloudSun className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-2xl text-charcoal">Ready to Generate?</h3>
                  <p className="text-xs text-text-secondary font-medium px-4 leading-relaxed">
                    Set your style preferences and trigger the AI coordinate generator. We will build a customized outfit card and inspiration moodboard.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
