import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fashion Fusion — AI Outfit Suggestion & Wardrobe Stylist",
  description: "A premium AI-powered outfit suggestion and wardrobe styling web application. Find the perfect look for any occasion, weather, season, and mood.",
  keywords: ["fashion", "AI stylist", "outfit generator", "wardrobe planner", "rate my outfit", "styling tips"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${dmSans.variable} antialiased min-h-screen bg-white text-charcoal`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
