"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  User,
  Mail,
  Calendar,
  Shirt,
  Layers,
  Star,
  LogOut,
  Sparkles,
  Shield,
  Edit3,
} from "lucide-react";
import type { User as SupabaseUser } from "@supabase/supabase-js";

interface UserProfile {
  id: string;
  username?: string;
  full_name?: string;
  avatar_url?: string;
  bio?: string;
  style_preferences?: string[];
  created_at?: string;
}

interface Stats {
  wardrobeCount: number;
  savedCount: number;
  avgScore: number;
}

export default function ProfilePage() {
  const router = useRouter();
  const supabase = createClient();

  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<Stats>({ wardrobeCount: 0, savedCount: 0, avgScore: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) {
          router.push("/login");
          return;
        }
        setUser(authUser);

        // Fetch profile from profiles table
        const { data: profileData } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", authUser.id)
          .single();

        if (profileData) setProfile(profileData);

        // Fetch stats
        const { count: wardrobeCount } = await supabase
          .from("wardrobe_items")
          .select("*", { count: "exact", head: true })
          .eq("user_id", authUser.id);

        const { count: savedCount } = await supabase
          .from("saved_outfits")
          .select("*", { count: "exact", head: true })
          .eq("user_id", authUser.id);

        setStats({
          wardrobeCount: wardrobeCount || 0,
          savedCount: savedCount || 0,
          avgScore: 8.2,
        });
      } catch (err) {
        console.error("Profile fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-8 animate-pulse pt-4 max-w-2xl mx-auto">
        <div className="h-40 bg-grey-light rounded-large" />
        <div className="h-24 bg-grey-light rounded-large" />
        <div className="grid grid-cols-3 gap-4">
          <div className="h-24 bg-grey-light rounded-medium" />
          <div className="h-24 bg-grey-light rounded-medium" />
          <div className="h-24 bg-grey-light rounded-medium" />
        </div>
      </div>
    );
  }

  const displayName =
    profile?.full_name ||
    profile?.username ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Fashionista";

  const email = user?.email || "—";
  const avatarUrl =
    profile?.avatar_url ||
    user?.user_metadata?.avatar_url ||
    user?.user_metadata?.picture ||
    null;

  const joinDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  const provider = user?.app_metadata?.provider || "email";

  const stylePreferences: string[] = profile?.style_preferences || [];

  return (
    <div className="flex flex-col gap-8 animate-fade-up max-w-2xl mx-auto w-full">
      {/* Page Header */}
      <div className="border-b border-grey-border pb-6">
        <span className="text-xs uppercase tracking-widest text-text-secondary font-bold font-sans">
          Account
        </span>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-charcoal leading-tight mt-1">
          My <span className="text-blue-accent italic font-light">Profile</span>
        </h1>
      </div>

      {/* Profile Card */}
      <div className="bg-white border border-grey-border rounded-large shadow-card overflow-hidden">
        {/* Top banner */}
        <div className="h-24 bg-gradient-to-r from-blue-accent/20 via-neon-green/20 to-gold/20 relative">
          <div className="absolute inset-0 bg-white/40 backdrop-blur-sm" />
        </div>

        {/* Avatar + name row */}
        <div className="px-6 pb-6 -mt-10 flex items-end justify-between gap-4">
          <div className="flex items-end gap-4">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full border-4 border-white shadow-card bg-grey-light flex items-center justify-center overflow-hidden flex-shrink-0">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-blue-accent/10 flex items-center justify-center">
                  <User className="w-9 h-9 text-blue-accent" />
                </div>
              )}
            </div>

            <div className="mb-1">
              <h2 className="font-display font-black text-2xl text-charcoal leading-tight">
                {displayName}
              </h2>
              {profile?.username && (
                <p className="text-sm text-text-secondary font-medium">
                  @{profile.username}
                </p>
              )}
            </div>
          </div>

          {/* Sign Out button */}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-xs font-bold text-red-score border border-red-score/30 hover:bg-red-score/5 px-4 py-2 rounded-pill transition-all duration-200 mb-1"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>

        {/* Bio */}
        {profile?.bio && (
          <p className="px-6 pb-4 text-sm text-text-secondary leading-relaxed">
            {profile.bio}
          </p>
        )}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Wardrobe Items", value: stats.wardrobeCount, icon: Shirt, color: "text-blue-accent", bg: "bg-blue-accent/10" },
          { label: "Saved Outfits", value: stats.savedCount, icon: Layers, color: "text-gold", bg: "bg-gold/10" },
          { label: "Style Score", value: `${stats.avgScore}/10`, icon: Star, color: "text-green-score", bg: "bg-green-score/10" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-white border border-grey-border rounded-large p-4 flex flex-col items-center gap-2 shadow-card text-center"
            >
              <div className={`w-10 h-10 rounded-medium ${stat.bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className="font-display font-black text-2xl text-charcoal">
                {stat.value}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Account Details Card */}
      <div className="bg-white border border-grey-border rounded-large shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-grey-border flex items-center gap-2">
          <Shield className="w-4 h-4 text-text-secondary" />
          <h3 className="font-sans font-bold text-sm text-charcoal uppercase tracking-wider">
            Account Details
          </h3>
        </div>

        <div className="divide-y divide-grey-border">
          {/* Email */}
          <div className="px-6 py-4 flex items-center gap-4">
            <div className="w-9 h-9 rounded-medium bg-grey-light flex items-center justify-center flex-shrink-0">
              <Mail className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Email Address
              </span>
              <span className="text-sm font-semibold text-charcoal truncate">{email}</span>
            </div>
          </div>

          {/* Full Name */}
          <div className="px-6 py-4 flex items-center gap-4">
            <div className="w-9 h-9 rounded-medium bg-grey-light flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Display Name
              </span>
              <span className="text-sm font-semibold text-charcoal">{displayName}</span>
            </div>
          </div>

          {/* Member Since */}
          <div className="px-6 py-4 flex items-center gap-4">
            <div className="w-9 h-9 rounded-medium bg-grey-light flex items-center justify-center flex-shrink-0">
              <Calendar className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Member Since
              </span>
              <span className="text-sm font-semibold text-charcoal">{joinDate}</span>
            </div>
          </div>

          {/* Sign-in Provider */}
          <div className="px-6 py-4 flex items-center gap-4">
            <div className="w-9 h-9 rounded-medium bg-grey-light flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Sign-in Method
              </span>
              <span className="text-sm font-semibold text-charcoal capitalize">{provider}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Style Preferences */}
      {stylePreferences.length > 0 && (
        <div className="bg-white border border-grey-border rounded-large shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-grey-border flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-text-secondary" />
            <h3 className="font-sans font-bold text-sm text-charcoal uppercase tracking-wider">
              Style Preferences
            </h3>
          </div>
          <div className="px-6 py-4 flex flex-wrap gap-2">
            {stylePreferences.map((pref, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-pill bg-blue-accent/10 text-blue-accent text-xs font-bold uppercase tracking-wider"
              >
                {pref}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* User ID (subtle) */}
      <div className="text-center pb-4">
        <p className="text-[10px] text-text-muted font-mono">
          User ID: {user?.id?.slice(0, 8)}…{user?.id?.slice(-4)}
        </p>
      </div>
    </div>
  );
}
