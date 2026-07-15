"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sparkles, MessageCircle, TrendingUp, Shirt } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/dashboard", icon: Home },
    { name: "Generate", href: "/dashboard/generate", icon: Sparkles },
    { name: "Chat", href: "/chat", icon: MessageCircle },
    { name: "Trending", href: "/trending", icon: TrendingUp },
    { name: "Wardrobe", href: "/wardrobe", icon: Shirt }, // Shirt matches wardrobe, User can be profile
  ];

  // Don't show bottom nav on login/signup/onboarding pages OR the chat page
  const hideBottomNav = ["/login", "/signup", "/onboarding", "/chat"].includes(pathname);
  if (hideBottomNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[72px] bg-charcoal border-t border-grey-border/10 rounded-t-large z-50 md:hidden flex items-center justify-around px-4 pb-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center justify-center flex-1 h-full py-1 relative group"
          >
            {/* Active Pill background */}
            <div
              className={`flex items-center justify-center w-12 h-8 rounded-pill transition-all duration-300 ${
                isActive
                  ? "bg-blue-accent text-white scale-100"
                  : "text-white/40 hover:text-white/75 scale-95"
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>

            {/* Bottom Dot for Active State */}
            <span
              className={`absolute bottom-1 w-1 h-1 bg-white rounded-full transition-all duration-300 ${
                isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
}
