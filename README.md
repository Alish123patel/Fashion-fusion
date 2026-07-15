# Fashion Fusion 🌟

**Fashion Fusion** is a premium, AI-powered virtual wardrobe catalog and styling coordinator. Built with **Next.js 14 App Router, TypeScript, Tailwind CSS, Supabase PostgreSQL, and Gemini 1.5 Flash (Text & Vision)**, the platform helps users digitize their closets, receive custom coordinate combinations, consult with a conversational stylist, and rate outfits based on target occasions.

---

## 🚀 Key Features

1.  **Style Persona Quiz:** Multi-step onboarding quiz mapping user aesthetics, color choices, and target venues to establish a permanent style profile.
2.  **AI Auto-Tagging Closet:** Digitized wardrobe cataloging utilizing Gemini 1.5 Flash Vision to auto-parse item name, category, primary color, and lowercase tags from photos.
3.  **Outfit Coordinator & Canvas:** Fine-tune coordinates matching weather, season, and mood. Includes a **visual drag-and-drop Mix & Match Canvas** and **OOTD Weekly Planner**.
4.  **AI Chat Stylist ("Fuse"):** Warm, knowledgeable, and responsive styling assistant yielding practical wardrobe recommendations.
5.  **Rate My Outfit:** Visual occasion-suitability scanner scoring outfits (1–10 gauge) and returning detailed positives, adjustments, and styling pro tips.
6.  **Trending Styles:** Curated season trends gallery featuring a 3-image mosaic collage layout and search caching to preserve API limits.

---

## 🛠️ Technology Stack

-   **Frontend:** Next.js 14 (App Router), TypeScript, React 18, Tailwind CSS, Framer Motion, Lucide Icons.
-   **Backend:** Next.js Serverless API Route Handlers.
-   **Database & Auth:** Supabase (PostgreSQL, Row Level Security, Auth Session cookies, Storage Buckets).
-   **AI Engines:** Gemini 1.5 Flash (via secure direct REST APIs).
-   **Integrations:** Unsplash Search Developer API (caching enabled).

---

## 📂 Detailed Portfolio Documentation

We maintain an extensive collection of technical guides under the [`/docs`](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs) folder:

1.  **[Technical Requirements Document (TRD)](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/TRD.md):** Vision statement, user problems solved, functional features scope.
2.  **[System Architecture Document](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/SYSTEM_ARCHITECTURE.md):** Next.js layout structures, serverless flows, render hydration strategy, and system flow diagrams.
3.  **[Database Schema Guide](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/DATABASE_SCHEMA.md):** PostgreSQL tables, constraints, Supabase storage buckets, and Row Level Security (RLS) policies.
4.  **[API Reference Documentation](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/API_DOCUMENTATION.md):** JSON payload structures and response definitions for our 5 custom endpoints.
5.  **[AI Integration Guide](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/AI_INTEGRATION.md):** Gemini REST calling patterns, Base64 vision formatting, and output parsing regex cleansers.
6.  **[Authentication & Middleware](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/AUTHENTICATION.md):** Supabase Auth flow, session cookie synchronization, and edge route interceptors.
7.  **[Local Development Setup Guide](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/DEVELOPMENT_GUIDE.md):** Installation command lines, SQL scripts, and `.env.local` templates.
8.  **[Production Cloud Deployment Guide](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/DEPLOYMENT_GUIDE.md):** Hosting on Vercel, Supabase storage migrations, and CORS configurations.
9.  **[Milestones Roadmap](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/ROADMAP.md):** Finished milestones status check list.
10. **[Code Changelog](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/CHANGELOG.md):** Release logs tracking updates and TypeScript fixes.
11. **[Viva / Interview Prep Guide](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/VIVA_PREPARATION.md):** High-yield interview questions covering architecture, rate limiting, and database optimizations.

---

## ⚡ Quick Start

1.  **Clone & Install:**
    ```bash
    npm install
    ```
2.  **Set Environment Variables:** Add your Supabase, Gemini, and Unsplash credentials in `.env.local`. See **[Development Guide](file:///c:/Users/Admin/Desktop/Fashion-fusion/docs/DEVELOPMENT_GUIDE.md)**.
3.  **Sync DB Schema:** Execute SQL schema scripts in your Supabase SQL editor.
4.  **Run Dev Server:**
    ```bash
    npm run dev
    ```
    Visit [http://localhost:3000](http://localhost:3000) to preview.
