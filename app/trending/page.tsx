"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Flame } from "lucide-react";
import { toast } from "@/components/Toast";

interface Trend {
  name: string;
  description: string;
  images: string[];
}

export default function TrendingPage() {
  const [trends, setTrends] = useState<Trend[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const response = await fetch("/api/trending");
        if (!response.ok) {
          throw new Error("Failed to load trends.");
        }
        const data = await response.json();
        setTrends(data);
      } catch (err) {
        console.error(err);
        toast("Could not refresh trends right now. Showing placeholders.", "info");
      } finally {
        setLoading(false);
      }
    };

    fetchTrends();
  }, []);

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
            Trending Styles
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 bg-gold/10 border border-gold/20 text-gold px-3.5 py-2 rounded-pill text-xs font-bold font-sans">
          <Flame className="w-4 h-4 fill-current animate-pulse" />
          Season Highlights
        </div>
      </div>

      {loading ? (
        /* Loading Skeletons */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white border border-grey-border rounded-large p-5 flex flex-col gap-4 animate-pulse">
              <div className="h-[200px] bg-grey-light rounded-medium w-full" />
              <div className="h-6 bg-grey-light rounded-medium w-1/2" />
              <div className="h-12 bg-grey-light rounded-medium w-full" />
            </div>
          ))}
        </div>
      ) : (
        /* Trends Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
          {trends.map((trend, idx) => (
            <div
              key={idx}
              className="bg-white border border-grey-border rounded-large p-5 flex flex-col gap-4 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 group"
            >
              {/* 3-Image Mosaic collage */}
              <div className="grid grid-cols-3 gap-2 h-[200px] md:h-[180px] w-full">
                {/* Large Left Image (2/3 width) */}
                <div className="col-span-2 rounded-medium overflow-hidden border border-grey-border bg-grey-light relative">
                  <img
                    src={trend.images[0]}
                    alt={`${trend.name} 1`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                {/* Stacked Right Images */}
                <div className="grid grid-rows-2 gap-2 h-full">
                  <div className="rounded-medium overflow-hidden border border-grey-border bg-grey-light">
                    <img
                      src={trend.images[1]}
                      alt={`${trend.name} 2`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="rounded-medium overflow-hidden border border-grey-border bg-grey-light">
                    <img
                      src={trend.images[2]}
                      alt={`${trend.name} 3`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Title & Info */}
              <div className="flex flex-col gap-1.5 mt-2">
                <h3 className="font-display font-bold text-2xl text-charcoal flex items-center gap-2">
                  {trend.name}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed font-sans font-medium">
                  {trend.description}
                </p>
              </div>

              {/* Action Link */}
              <Link
                href={`/dashboard/generate?style=${encodeURIComponent(trend.name)}`}
                className="text-[10px] font-bold uppercase tracking-wider text-blue-accent hover:text-charcoal inline-flex items-center gap-1 mt-auto pt-2 transition-colors"
              >
                Style with this Trend <Sparkles className="w-3 h-3 fill-current" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
