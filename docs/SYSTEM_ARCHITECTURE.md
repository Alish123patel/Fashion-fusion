# System Architecture Document

This document outlines the architectural components, data flows, and tech integrations of **Fashion Fusion**.

---

## 1. Architectural Overview

```mermaid
graph TD
    User([Browser Client]) -->|Next.js Client Components| Frontend[Next.js App Router Layer]
    Frontend -->|Database Sync & Auth| Supabase[Supabase DB / Storage / Auth]
    Frontend -->|Server API Routes| API[Next.js API Route Handlers]
    API -->|REST API calls| Gemini[Gemini 1.5 Flash Vision / Text]
    API -->|Image Search| Unsplash[Unsplash Developer API]
```

Fashion Fusion follows a modern **Serverless Client-Server** model built on Next.js:
1. **Frontend Layer (Client-Side):** Developed using Next.js App Router Client Components for rich interactive states (drag-and-drop, sliders, popups, and visual canvas coordinates).
2. **Backend API Layer (Server-Side):** Serverless Next.js API route handlers to hide API keys (Unsplash, Gemini) and enforce caching rules.
3. **Database & Storage Layer:** Supabase provides secure PostgreSQL storage, relational tables, storage buckets for wardrobe pictures, and JWT cookie session verification.

---

## 2. Component Design & Directory Structure
The workspace is organized into clean, modular folders matching production standards:
- `/app`: App Router directories defining pages (Auth, Dashboard, Chat, Wardrobe, Canvas, Rate, Trending) and APIs.
- `/components`: Shared, visual global components (`Navbar`, `BottomNav`, `StatsCard`, `OutfitCard`, `Toast`).
- `/features`: Module-specific sub-features (e.g. `/wardrobe/AddItemForm.tsx`, `/generator/MixMatchCanvas.tsx`).
- `/lib`: Singleton helpers (Supabase browser client, server cookies handlers, middleware session refresher).
- `/styles`: Global CSS theme tokens.

---

## 3. Render and Hydration Strategy
- **Interactive Routes:** `/dashboard`, `/wardrobe`, `/chat`, `/rate`, `/trending` are marked `"use client"` because they rely heavily on state hydration, browser files API, drag-and-drop actions, and local state.
- **Middleware Boundary:** All routes (except auth pages) are protected by a global `middleware.ts` that validates token cookies against Supabase auth API.
- **REST Integrations:** Serverless handlers execute fast endpoints to fetch predictions from Gemini or images from Unsplash, returning lightweight JSON structures to the browser.
