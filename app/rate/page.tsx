"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Upload, X, ArrowLeft, Loader2, Award, ChevronRight, ThumbsUp, Wrench } from "lucide-react";
import { toast } from "@/components/Toast";

interface RatingResult {
  score: number;
  verdict: string;
  positives: string[];
  improvements: string[];
  tip: string;
}

export default function RateOutfitPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [occasion, setOccasion] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RatingResult | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = async (file: File) => {
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      toast("Please upload a JPG or PNG image.", "error");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast("Image must be smaller than 10MB.", "error");
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    setResult(null); // Clear previous results
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleRateOutfit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview) {
      toast("Please select an image to rate.", "error");
      return;
    }

    setLoading(true);
    const base64Data = imagePreview.split(",")[1];
    const mimeType = imageFile?.type || "image/jpeg";

    try {
      const response = await fetch("/api/rate-outfit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType,
          occasion: occasion.trim() || "General Styling",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to rate outfit.");
      }

      const data = await response.json();
      setResult(data);
      toast("Outfit analyzed successfully!", "success");
    } catch (err) {
      console.error(err);
      toast((err as Error).message || "Failed to analyze outfit.", "error");
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setResult(null);
  };

  // Get score border colors dynamically
  const getScoreColorClass = (score: number) => {
    if (score >= 8) return "border-green-score text-green-score bg-green-score/5";
    if (score >= 6) return "border-amber-score text-amber-score bg-amber-score/5";
    return "border-red-score text-red-score bg-red-score/5";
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
            Rate My Outfit
          </h1>
        </div>
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image upload & trigger */}
        <div className="lg:col-span-5 flex flex-col gap-6 w-full">
          <div className="bg-white border border-grey-border rounded-large p-6 md:p-8 shadow-card flex flex-col gap-5">
            <div>
              <h3 className="font-display font-bold text-2xl text-charcoal">Outfit Scanner</h3>
              <p className="text-xs text-text-secondary mt-0.5 font-medium">Upload your look and specify the target venue.</p>
            </div>

            <form onSubmit={handleRateOutfit} className="flex flex-col gap-5">
              {/* Image box */}
              {imagePreview ? (
                <div className="relative border border-grey-border rounded-medium overflow-hidden h-[300px] flex items-center justify-center bg-grey-light group shadow-sm">
                  <img
                    src={imagePreview}
                    alt="Upload preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                    <button
                      type="button"
                      onClick={clearImage}
                      className="bg-white/90 hover:bg-white text-charcoal p-2.5 rounded-full shadow-md transition-transform duration-200 hover:scale-105"
                      title="Clear Photo"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {loading && (
                    <div className="absolute inset-0 bg-white/85 backdrop-blur-sm flex flex-col items-center justify-center gap-3 z-20">
                      <Loader2 className="w-8 h-8 text-blue-accent animate-spin" />
                      <span className="text-xs font-bold text-charcoal animate-pulse">
                        Analyzing Fit & Aesthetics...
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-medium h-[300px] flex flex-col items-center justify-center text-center p-6 cursor-pointer transition-all duration-200 shadow-sm ${
                    dragActive
                      ? "border-blue-accent bg-blue-accent/5"
                      : "border-grey-border hover:border-text-secondary bg-grey-light/35"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png, image/jpeg"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Upload className="w-10 h-10 text-text-muted mb-3" />
                  <p className="text-xs font-bold text-charcoal leading-tight">
                    Drag & drop outfit photograph
                  </p>
                  <p className="text-[10px] text-text-muted mt-1 leading-normal px-6">
                    Supports JPG, PNG formats up to 10MB limits.
                  </p>
                </div>
              )}

              {/* Occasion target */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="targetOccasion">
                  Styling Target (Occasion)
                </label>
                <input
                  id="targetOccasion"
                  type="text"
                  placeholder="e.g. Wedding Guest, Job Interview"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  disabled={loading}
                  className="w-full bg-grey-light border border-transparent rounded-inputs py-2.5 px-4 text-xs font-semibold focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading || !imagePreview}
                className="w-full bg-charcoal hover:bg-charcoal/90 disabled:bg-charcoal/30 text-white rounded-pill py-3 text-xs font-bold uppercase tracking-wider transition-all duration-200 mt-2 flex items-center justify-center gap-2"
              >
                {loading ? "Analyzing Outfit..." : "Analyze Outfit"}
                {!loading && <ChevronRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Score & feedback */}
        <div className="lg:col-span-7 flex flex-col gap-6 min-h-[400px] justify-center items-center">
          {loading ? (
            /* Loading shimmer panel */
            <div className="flex flex-col items-center justify-center gap-4 py-20 text-center animate-pulse">
              <div className="w-32 h-32 rounded-full bg-grey-light border-4 border-grey-border" />
              <div className="h-6 bg-grey-light rounded-medium w-48 mt-2" />
              <div className="h-20 bg-grey-light rounded-medium w-96" />
            </div>
          ) : result ? (
            /* Rating results */
            <div className="w-full flex flex-col gap-6 animate-fade-up">
              {/* Score card */}
              <div className="bg-white border border-grey-border rounded-large p-6 md:p-8 shadow-card flex flex-col sm:flex-row items-center gap-8">
                {/* 120px Circular score */}
                <div className={`w-32 h-32 rounded-full border-[6px] ${getScoreColorClass(result.score)} flex flex-col items-center justify-center flex-shrink-0 shadow-sm`}>
                  <span className="font-display font-black text-4xl leading-none">
                    {result.score}
                  </span>
                  <span className="text-[9px] uppercase tracking-widest font-bold text-text-secondary mt-1">
                    Score
                  </span>
                </div>
                
                {/* Verdict Text */}
                <div className="flex flex-col gap-2 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-blue-accent/10 border border-blue-accent/15 text-xs font-bold text-blue-accent w-fit mx-auto sm:mx-0">
                    <Award className="w-4 h-4" />
                    Critique Result
                  </div>
                  <h3 className="font-display font-bold text-3xl text-charcoal">
                    Verdict: <span className="text-blue-accent italic font-light">{result.verdict}</span>
                  </h3>
                  <p className="text-xs text-text-secondary font-semibold font-sans mt-0.5">
                    Evaluated suitabilities for <span className="text-charcoal font-bold">&ldquo;{occasion || "General Everyday Styling"}&rdquo;</span>.
                  </p>
                </div>
              </div>

              {/* Positives & Improvements layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Positives */}
                <div className="bg-white border border-grey-border rounded-large p-6 shadow-card flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-widest text-green-score font-bold font-sans flex items-center gap-1.5">
                    <ThumbsUp className="w-4 h-4 text-green-score" />
                    Positives
                  </span>
                  <ul className="flex flex-col gap-2.5">
                    {result.positives.map((pos, idx) => (
                      <li key={idx} className="text-xs font-medium text-text-secondary flex items-start gap-2 leading-relaxed">
                        <span className="text-green-score font-bold mt-0.5">✓</span>
                        {pos}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Improvements */}
                <div className="bg-white border border-grey-border rounded-large p-6 shadow-card flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-widest text-amber-score font-bold font-sans flex items-center gap-1.5">
                    <Wrench className="w-4 h-4 text-amber-score" />
                    Adjustments
                  </span>
                  <ul className="flex flex-col gap-2.5">
                    {result.improvements.map((imp, idx) => (
                      <li key={idx} className="text-xs font-medium text-text-secondary flex items-start gap-2 leading-relaxed">
                        <span className="text-amber-score font-bold mt-0.5">✦</span>
                        {imp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pro Tip Card */}
              <div className="bg-charcoal border-l-[5px] border-blue-accent rounded-medium p-5 shadow-modal text-white flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-white/50">
                  Styling Pro Tip
                </span>
                <p className="text-xs md:text-sm font-sans font-medium leading-relaxed italic text-white/95">
                  &ldquo;{result.tip}&rdquo;
                </p>
              </div>
            </div>
          ) : (
            /* Empty state */
            <div className="bg-grey-light/35 border border-dashed border-grey-border rounded-large p-12 text-center flex flex-col items-center justify-center gap-5 max-w-[440px] mx-auto w-full">
              <div className="w-14 h-14 rounded-full bg-blue-accent/10 flex items-center justify-center text-blue-accent">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-2xl text-charcoal">Awaiting Critique</h3>
                <p className="text-xs text-text-secondary font-medium px-4 leading-relaxed">
                  Provide an image preview and tap analyze to retrieve aesthetic scores, color harmony reviews, suitability checkmarks, and pro tips.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
