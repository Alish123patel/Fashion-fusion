"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Sparkles, User as UserIcon, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Listen to real Supabase auth state
  useEffect(() => {
    // Check current session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });

    // Subscribe to auth changes (login / logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const navLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Generate Outfit", href: "/dashboard/generate" },
    { name: "Chat Stylist", href: "/chat" },
    { name: "Rate My Outfit", href: "/rate" },
    { name: "Trending", href: "/trending" },
    { name: "My Wardrobe", href: "/wardrobe" },
  ];

  const isActive = (path: string) => pathname === path;

  // Don't show navbar on login/signup/onboarding pages
  const hideNavbar = ["/login", "/signup", "/onboarding"].includes(pathname);
  if (hideNavbar) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-grey-border z-50 transition-all duration-200 hidden md:block">
      <div className="max-w-[1200px] h-full mx-auto px-6 flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center space-x-2 text-charcoal hover:opacity-90 transition-opacity">
          <div className="w-9 h-9 rounded-full bg-charcoal flex items-center justify-center text-neon-green">
            <Sparkles className="w-5 h-5 fill-current" />
          </div>
          <span className="font-display font-black text-xl tracking-tight uppercase">
            Fashion <span className="text-blue-accent font-sans font-bold text-lg">Fusion</span>
          </span>
        </Link>

        {/* Center: Nav Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold tracking-wide transition-colors duration-200 hover:text-gold ${
                isActive(link.href)
                  ? "text-blue-accent border-b-2 border-blue-accent pb-1"
                  : "text-text-secondary"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right: Auth Button */}
        <div className="flex items-center space-x-4">
          {isLoggedIn ? (
            <div className="flex items-center space-x-4">
              <Link href="/profile" className="flex items-center space-x-2 group">
                <div className="w-9 h-9 rounded-full bg-grey-light border border-grey-border flex items-center justify-center text-charcoal group-hover:border-blue-accent transition-colors">
                  <UserIcon className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold text-charcoal group-hover:text-blue-accent transition-colors hidden xl:inline">
                  My Profile
                </span>
              </Link>
              <button
                onClick={handleSignOut}
                className="flex items-center space-x-1.5 text-text-secondary hover:text-red-score px-3 py-2 rounded-full hover:bg-grey-light transition-colors font-semibold text-sm"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                href="/login"
                className="text-sm font-bold text-charcoal hover:text-blue-accent transition-colors px-4 py-2"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="bg-neon-green hover:bg-charcoal text-charcoal hover:text-white px-5 py-2.5 rounded-pill text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
