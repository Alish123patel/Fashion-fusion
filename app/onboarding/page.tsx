"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Check, ArrowRight, Award, CheckCircle2 } from "lucide-react";
import { toast } from "@/components/Toast";

interface StyleOption {
  id: string;
  title: string;
  description: string;
  persona: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [step, setStep] = useState(1);
  const [vibe, setVibe] = useState("");
  const [colors, setColors] = useState<string[]>([]);
  const [occasions, setOccasions] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [persona, setPersona] = useState<{
    name: string;
    description: string;
    colors: string;
    occasions: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
      } else {
        setUser(user);
      }
    };
    checkUser();
  }, [router, supabase]);

  const styleVibes: StyleOption[] = [
    { id: "quiet-luxury", title: "Quiet Luxury", description: "Understated elegance, tailored cuts, neutral tones.", persona: "Quiet Luxury" },
    { id: "streetwear", title: "Streetwear Luxe", description: "Oversized silhouettes, sneakers, bold urban branding.", persona: "Streetwear Luxe" },
    { id: "minimalist", title: "Minimalist", description: "Clean lines, capsule pieces, focus on quality basics.", persona: "Minimalist" },
    { id: "corporate-chic", title: "Corporate Chic", description: "Structured blazers, modern workwear, sophisticated style.", persona: "Corporate Chic" },
    { id: "boho-modern", title: "Boho Modern", description: "Relaxed fits, artistic prints, flowing contemporary shapes.", persona: "Boho Modern" },
  ];

  const colorPalettes = [
    { name: "Neutrals", description: "Beige, white, brown, grey", hexes: ["#F5F5DC", "#FFFFFF", "#8B4513", "#808080"] },
    { name: "Monochrome", description: "All black & white", hexes: ["#000000", "#FFFFFF"] },
    { name: "Earth Tones", description: "Olive, rust, mustard, sage", hexes: ["#556B2F", "#B22222", "#FFDB58", "#9C9C7C"] },
    { name: "Pastels", description: "Lavender, mint, peach, baby blue", hexes: ["#E6E6FA", "#AAF0D1", "#FFDAB9", "#E0FFFF"] },
    { name: "Vibrants", description: "Cobalt, neon, crimson, emerald", hexes: ["#0047AB", "#AAEE35", "#DC143C", "#046307"] },
  ];

  const occasionList = [
    "Office / Work",
    "Casual Hanging Out",
    "Date Nights",
    "Cocktails & Formal Events",
    "Gym & Athletics",
    "Festivals & Concerts",
  ];

  const handleColorToggle = (colorName: string) => {
    setColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  const handleOccasionToggle = (occ: string) => {
    setOccasions((prev) =>
      prev.includes(occ) ? prev.filter((o) => o !== occ) : [...prev, occ]
    );
  };

  const runAnalysis = () => {
    if (!vibe) {
      toast("Please select a style vibe.", "info");
      return;
    }
    if (colors.length === 0) {
      toast("Please select at least one color palette.", "info");
      return;
    }
    if (occasions.length === 0) {
      toast("Please select at least one styling occasion.", "info");
      return;
    }
    
    setStep(4);
    setAnalyzing(true);
    
    // Simulate AI calculation
    setTimeout(() => {
      const chosenVibe = styleVibes.find((v) => v.id === vibe);
      const calculatedPersona = {
        name: chosenVibe?.persona || "Classic Elegance",
        description: chosenVibe?.description || "Timeless style coordinates",
        colors: colors.join(", "),
        occasions: occasions.slice(0, 2).join(" & "),
      };
      setPersona(calculatedPersona);
      setAnalyzing(false);
      setStep(5);
    }, 2500);
  };

  const savePreferences = async () => {
    if (!user || !persona) return;
    setSaving(true);
    
    const prefs = [
      `persona:${persona.name}`,
      ...colors.map(c => `color:${c}`),
      ...occasions.map(o => `occasion:${o}`)
    ];

    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        style_preferences: prefs,
        username: user.user_metadata?.full_name || user.email?.split("@")[0] || "User",
      });

    setSaving(false);
    
    if (error) {
      toast(error.message, "error");
    } else {
      toast("Style profile created successfully!", "success");
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="w-full max-w-[640px] bg-white border border-grey-border rounded-large shadow-modal p-8 md:p-12 min-h-[480px] flex flex-col justify-between">
      {/* Steps Counter */}
      {step <= 3 && (
        <div className="flex justify-between items-center mb-6">
          <span className="text-[11px] uppercase tracking-wider text-text-secondary font-bold">
            Step {step} of 3
          </span>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-8 h-1.5 rounded-full transition-all duration-300 ${
                  s <= step ? "bg-blue-accent" : "bg-grey-border"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Step Contents */}
      <div className="flex-grow flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {/* STEP 1: STYLE VIBE */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h1 className="font-display font-bold text-3xl md:text-4xl text-charcoal">
                  Define your styling vibe
                </h1>
                <p className="text-sm text-text-secondary mt-1 font-medium">
                  Which description feels closest to your personal expression?
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {styleVibes.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setVibe(opt.id)}
                    className={`text-left p-4 rounded-medium border text-sm font-sans flex items-center justify-between transition-all duration-200 ${
                      vibe === opt.id
                        ? "border-blue-accent bg-blue-accent/5 ring-1 ring-blue-accent"
                        : "border-grey-border hover:border-text-muted hover:bg-grey-light/50"
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-charcoal">{opt.title}</h4>
                      <p className="text-xs text-text-secondary mt-0.5">{opt.description}</p>
                    </div>
                    {vibe === opt.id && (
                      <div className="w-5 h-5 rounded-full bg-blue-accent flex items-center justify-center text-white">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 2: COLORS */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h1 className="font-display font-bold text-3xl md:text-4xl text-charcoal">
                  Select color palettes
                </h1>
                <p className="text-sm text-text-secondary mt-1 font-medium">
                  What colors do you feel most comfortable wearing? (Select multiple)
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {colorPalettes.map((palette) => {
                  const isSelected = colors.includes(palette.name);
                  return (
                    <button
                      key={palette.name}
                      onClick={() => handleColorToggle(palette.name)}
                      className={`text-left p-4 rounded-medium border text-sm font-sans flex items-center justify-between transition-all duration-200 ${
                        isSelected
                          ? "border-blue-accent bg-blue-accent/5 ring-1 ring-blue-accent"
                          : "border-grey-border hover:border-text-muted hover:bg-grey-light/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-1.5">
                          {palette.hexes.map((hex, idx) => (
                            <div
                              key={idx}
                              className="w-5 h-5 rounded-full border border-white"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <div>
                          <h4 className="font-bold text-charcoal">{palette.name}</h4>
                          <p className="text-xs text-text-secondary mt-0.5">{palette.description}</p>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-blue-accent flex items-center justify-center text-white">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 3: OCCASIONS */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h1 className="font-display font-bold text-3xl md:text-4xl text-charcoal">
                  What are you styling for?
                </h1>
                <p className="text-sm text-text-secondary mt-1 font-medium">
                  Select the main activities in your week. (Select multiple)
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {occasionList.map((occ) => {
                  const isSelected = occasions.includes(occ);
                  return (
                    <button
                      key={occ}
                      onClick={() => handleOccasionToggle(occ)}
                      className={`px-5 py-3 rounded-pill border text-xs font-bold transition-all duration-200 ${
                        isSelected
                          ? "bg-blue-accent text-white border-blue-accent shadow-card"
                          : "bg-white text-charcoal border-grey-border hover:border-charcoal"
                      }`}
                    >
                      {occ}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 4: LOADING / ANALYZING STYLE */}
          {step === 4 && analyzing && (
            <motion.div
              key="step4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center gap-6 py-12 text-center"
            >
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full border-4 border-grey-border" />
                <div className="absolute inset-0 rounded-full border-4 border-t-blue-accent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center text-blue-accent">
                  <Sparkles className="w-8 h-8 fill-current animate-pulse" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-2xl text-charcoal">Fusing Style Metrics...</h3>
                <p className="text-sm text-text-secondary font-medium max-w-[320px] leading-relaxed">
                  Our algorithm is matching color harmonies and aligning vibes to generate your digital style persona.
                </p>
              </div>
            </motion.div>
          )}

          {/* STEP 5: REVEAL PERSONA */}
          {step === 5 && persona && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center gap-6 py-6 text-center animate-fade-up"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                <Award className="w-9 h-9" />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] uppercase tracking-widest text-text-secondary font-bold">
                  Your Style Persona
                </span>
                <h2 className="font-display font-black text-4xl text-charcoal">{persona.name}</h2>
              </div>
              <div className="bg-grey-light border border-grey-border rounded-medium p-5 text-left w-full flex flex-col gap-3 font-sans text-xs">
                <p className="text-text-secondary leading-relaxed text-center italic border-b border-grey-border pb-3 text-sm">
                  &ldquo;{persona.description}&rdquo;
                </p>
                <div className="flex justify-between border-b border-grey-border pb-2.5">
                  <span className="text-text-secondary font-semibold">Color Palette</span>
                  <span className="text-charcoal font-bold">{persona.colors}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-text-secondary font-semibold">Priority Venues</span>
                  <span className="text-charcoal font-bold">{persona.occasions}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Navigation */}
      {step <= 3 && (
        <div className="flex justify-between items-center mt-8 border-t border-grey-border pt-6">
          <button
            onClick={() => setStep((prev) => Math.max(1, prev - 1))}
            disabled={step === 1}
            className={`text-xs font-bold uppercase tracking-wider transition-colors py-2.5 px-4 rounded-pill ${
              step === 1 ? "text-text-muted cursor-not-allowed" : "text-charcoal hover:bg-grey-light"
            }`}
          >
            Back
          </button>
          
          {step < 3 ? (
            <button
              onClick={() => setStep((prev) => Math.min(3, prev + 1))}
              disabled={(step === 1 && !vibe) || (step === 2 && colors.length === 0)}
              className="bg-charcoal hover:bg-charcoal/90 disabled:bg-charcoal/30 text-white rounded-pill px-6 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200"
            >
              Next
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={runAnalysis}
              disabled={occasions.length === 0}
              className="bg-neon-green hover:bg-charcoal text-charcoal hover:text-white rounded-pill px-6 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200"
            >
              Analyze Style
              <Sparkles className="w-3.5 h-3.5 fill-current" />
            </button>
          )}
        </div>
      )}

      {step === 5 && (
        <button
          onClick={savePreferences}
          disabled={saving}
          className="w-full bg-neon-green hover:bg-charcoal text-charcoal hover:text-white py-3.5 rounded-pill text-xs font-bold uppercase tracking-wider transition-all duration-200 mt-6 flex items-center justify-center gap-2"
        >
          {saving ? "Saving Profile..." : "Enter Stylist Dashboard"}
          {!saving && <CheckCircle2 className="w-4 h-4" />}
        </button>
      )}
    </div>
  );
}
