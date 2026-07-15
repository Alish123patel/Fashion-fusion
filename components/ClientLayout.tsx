"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import ToastContainer from "@/components/Toast";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  const isAuthRoute = ["/login", "/signup", "/onboarding"].includes(pathname);
  const isChatRoute = pathname === "/chat";
  
  // Standalone layout for login/signup/onboarding
  if (isAuthRoute) {
    return (
      <div className="min-h-screen bg-grey-light dark:bg-white flex items-center justify-center p-4">
        {children}
        <ToastContainer />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col min-h-screen bg-white text-charcoal">
      {/* Top Navigation */}
      <Navbar />
      
      {/* Main Content Area */}
      <main
        className={`mx-auto w-full transition-all duration-200 ${
          isChatRoute
            ? "h-screen w-screen overflow-hidden"
            : "max-w-[1200px] px-4 md:px-6 pt-20 pb-24 md:pb-8"
        }`}
      >
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav />
      
      {/* Global Alert System */}
      <ToastContainer />
    </div>
  );
}
