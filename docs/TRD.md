# Technical Requirements Document (TRD)

## 1. Executive Summary
**Fashion Fusion** is a premium, AI-powered virtual wardrobe organizer and styling coordinator. The application bridges the gap between digital wardrobe cataloging and AI-driven fashion advice. By utilizing computer vision (Gemini 1.5 Flash Vision) and natural language modeling, it allows users to digitize their physical clothing, receive customized coordination, consult an AI stylist, and rate outfits for specific occasions.

---

## 2. Key User Problems Solved
1. **Decision Fatigue ("Nothing to Wear"):** Automates outfit generation based on climate, style persona, and mood.
2. **Disorganized Wardrobes:** Provides a visual, category-filtered database of actual clothing items owned.
3. **Styling Insecurities:** Offers objective computer vision-based aesthetic critiques and constructive adjustments.
4. **Impulsive Purchasing:** Encourages shopping one's own closet before buying new garments.

---

## 3. Product Features & Scope

### A. Style Persona Quiz Onboarding
- Multi-step interactive quiz scoring style vibes, color palettes, and priority occasion venues.
- Custom algorithm resolving a descriptive style persona (e.g. *Quiet Luxury*, *Streetwear Luxe*).
- Persists user preferences into the database.

### B. Digitized Closet & AI Auto-Tagging
- Drag-and-drop photo upload zone.
- Automated tag/color/category parsing via Gemini Vision.
- Responsive category grids supporting items deletion.

### C. Outfit Coordinator & Canvas
- Filters coordinates by Style, Season, Weather, Gender, Mood, and Temperature.
- Generates descriptive layout (Top, Bottom, Shoes, Accessories) and Unsplash moodboards.
- Interactive drag-and-drop Mix & Match Canvas for manual outfit assembly.
- Weekly OOTD Planner scheduling outfits onto calendar slots.

### D. AI Chat Stylist ("Fuse")
- Real-time conversational panel equipped with styling suggestions.
- Instructed persona delivering warm, friendly, and practical advice under 5 sentences.

### E. Rate My Outfit
- Visually scores outfits (1–10 gauge) for target occasions.
- Returns list of Positives, Adjustments, and an actionable Pro Tip.

---

## 4. Technical Constraints & Design Tokens
- **Framework:** Next.js 14 App Router, TypeScript, React 18.
- **Database & Auth:** Supabase (PostgreSQL, Row Level Security, Auth Session cookies).
- **AI Models:** Gemini 1.5 Flash (via REST API calls).
- **Styling:** Tailwind CSS, Cormorant Garamond (display), DM Sans (sans-serif).
- **Rate Limits:** In-memory caching for Unsplash search queries to protect free-tier limits.
