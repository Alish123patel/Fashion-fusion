"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import StatsCard from "@/components/StatsCard";
import {
  Sparkles,
  MessageSquare,
  Upload,
  Shirt,
  TrendingUp,
  Calendar,
  Layers,
  Star,
  Plus,
} from "lucide-react";

interface UserProfile {
  id: string;
  username?: string;
  avatar_url?: string;
  style_preferences?: string[];
}

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();
  
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState({ wardrobeCount: 0, savedCount: 0, avgScore: 8.5 });
  const [loading, setLoading] = useState(true);
  
  // Custom interactive OOTD list for our OOTD Planner feature
  const [ootd] = useState<Record<string, string>[]>([
    { day: "Monday", name: "Monday Minimalism", category: "WORK WEAR", tag: "Sunny 24°C", img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&auto=format&fit=crop&q=80" },
    { day: "Wednesday", name: "Midweek Casual", category: "CASUAL WEAR", tag: "Cloudy 18°C", img: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=500&auto=format&fit=crop&q=80" },
    { day: "Friday", name: "Friday Vibe", category: "SOCIAL WEAR", tag: "Clear 20°C", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=80" },
  ]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          router.push("/login");
          return;
        }

        // Fetch Profile
        const { data: profileData, error: profileErr } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        if (profileData) {
          setProfile(profileData);
        } else if (profileErr && profileErr.code !== "PGRST116") {
          console.error("Profile error:", profileErr);
        }

        // Fetch Wardrobe items count
        const { count: wardrobeCount } = await supabase
          .from("wardrobe_items")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id);

        // Fetch Saved outfits count
        const { count: savedCount } = await supabase
          .from("saved_outfits")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id);

        setStats({
          wardrobeCount: wardrobeCount || 0,
          savedCount: savedCount || 0,
          avgScore: 8.2, // Default average score for initial display
        });
      } catch (err) {
        console.error("Dashboard data error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [router, supabase]);

  if (loading) {
    return (
      <div className="w-full flex flex-col gap-8 animate-pulse pt-4">
        {/* Header skeleton */}
        <div className="h-16 bg-grey-light rounded-medium w-2/3" />
        {/* Stats Row skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="h-28 bg-grey-light rounded-medium" />
          <div className="h-28 bg-grey-light rounded-medium" />
          <div className="h-28 bg-grey-light rounded-medium" />
        </div>
        {/* Actions grid skeleton */}
        <div className="h-64 bg-grey-light rounded-medium w-full" />
      </div>
    );
  }

  const username = profile?.username || "Fashionista";

  const quickActions = [
    {
      name: "AI Outfit Generator",
      desc: "Generate occasion-ready coordinates based on weather and mood.",
      href: "/dashboard/generate",
      icon: Sparkles,
      color: "bg-blue-accent/10 text-blue-accent",
      borderHover: "hover:border-blue-accent/40",
    },
    {
      name: "AI Chat Stylist",
      desc: "Consult Fuse, your 24/7 fashion styling companion.",
      href: "/chat",
      icon: MessageSquare,
      color: "bg-neon-green/15 text-charcoal",
      borderHover: "hover:border-neon-green/60",
    },
    {
      name: "Rate My Outfit",
      desc: "Upload outfit photos for computer vision scores & actionable tips.",
      href: "/rate",
      icon: Upload,
      color: "bg-gold/10 text-gold",
      borderHover: "hover:border-gold/40",
    },
    {
      name: "My Wardrobe",
      desc: "Add, review, and organize your digital catalog of clothes.",
      href: "/wardrobe",
      icon: Shirt,
      color: "bg-charcoal/5 text-charcoal",
      borderHover: "hover:border-charcoal/40",
    },
    {
      name: "Trending Styles",
      desc: "Explore 6 hardcoded trends and matching Unsplash cards.",
      href: "/trending",
      icon: TrendingUp,
      color: "bg-green-score/10 text-green-score",
      borderHover: "hover:border-green-score/40",
    },
  ];

  return (
    <div className="flex flex-col gap-10 animate-fade-up">
      {/* 1. Greeting */}
      <div className="flex justify-between items-end border-b border-grey-border pb-6">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-widest text-text-secondary font-bold font-sans">
            Styling Dashboard
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-charcoal leading-tight">
            Hello, <span className="text-blue-accent italic font-light font-display">{username}</span>!
          </h1>
        </div>
        <span className="text-xs font-bold text-text-secondary flex items-center gap-1.5 bg-grey-light px-3.5 py-2 rounded-pill border border-grey-border/50">
          <Calendar className="w-3.5 h-3.5" />
          {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
        </span>
      </div>

      {/* 2. Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatsCard label="Wardrobe Catalog" value={`${stats.wardrobeCount} Items`} icon={Shirt} />
        <StatsCard label="Saved Combinations" value={`${stats.savedCount} Outfits`} icon={Layers} />
        <StatsCard label="Styling Score" value={`${stats.avgScore} / 10`} icon={Star} />
      </div>

      {/* 3. Quick Actions */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display font-bold text-2xl text-charcoal">Quick Styling Suite</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <Link
                key={idx}
                href={action.href}
                className={`bg-white border border-grey-border rounded-large p-6 flex items-start gap-4 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 ${action.borderHover}`}
              >
                <div className={`w-11 h-11 rounded-medium ${action.color} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-sans font-bold text-base text-charcoal">{action.name}</h4>
                  <p className="text-xs text-text-secondary leading-relaxed font-medium">{action.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 4. Weekly OOTD Planner Preview (Premium Added feature) */}
      <div className="flex flex-col gap-6 pb-6">
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-1">
            <h3 className="font-display font-bold text-2xl text-charcoal">Weekly OOTD Planner</h3>
            <p className="text-xs text-text-secondary font-medium">Coordinate your outfit schedules for the week.</p>
          </div>
          <Link
            href="/dashboard/generate"
            className="text-xs font-bold text-blue-accent hover:text-charcoal uppercase tracking-wider flex items-center gap-1 transition-colors"
          >
            Manage Planner <Plus className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-thin md:grid md:grid-cols-3 md:mx-0 md:px-0">
          {ootd.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-grey-border rounded-large p-5 flex flex-col gap-4 shadow-card min-w-[260px] md:min-w-0"
            >
              <div className="flex justify-between items-center border-b border-grey-border pb-3">
                <span className="text-xs font-bold text-charcoal">{item.day}</span>
                <span className="px-2 py-0.5 rounded-pill bg-blue-accent/10 text-blue-accent text-[9px] font-bold uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
              <div className="flex gap-4 items-center">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-14 h-18 object-cover rounded-small border border-grey-border"
                />
                <div className="flex flex-col gap-1">
                  <h4 className="font-display font-bold text-lg text-charcoal leading-tight">{item.name}</h4>
                  <span className="text-[10px] text-text-secondary font-medium">{item.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
