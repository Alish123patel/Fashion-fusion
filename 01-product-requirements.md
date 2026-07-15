# Fashion Fusion — Product Requirements Document (PRD)
**Version:** 1.0 | **Date:** 2025 | **Status:** Active

---

## 1. PRODUCT OVERVIEW

**Name:** Fashion Fusion  
**Type:** AI-powered outfit suggestion and styling web application  
**Platform:** Web (Desktop + Mobile Responsive)  
**Cost:** ₹0 — all free tier APIs and services  

---

## 2. PROBLEM STATEMENT

People struggle to choose appropriate outfits for different occasions. They either overdress, underdress, or run out of ideas from their existing wardrobe. There is no free, intelligent web-based tool that helps users style outfits based on occasion, weather, and personal preference.

---

## 3. SOLUTION

Fashion Fusion provides:
- AI-generated outfit suggestions based on occasion + weather + style
- A personal wardrobe manager to catalogue owned clothes
- An AI chat stylist available 24/7
- Photo-based outfit rating with detailed feedback
- Trending style discovery with real fashion imagery

---

## 4. TARGET USERS

| Segment | Description |
|---------|-------------|
| Primary | Gen-Z (18–25), fashion-conscious, mobile-first |
| Secondary | Millennials (26–35), working professionals needing outfit guidance |
| Tertiary | Anyone who wants to dress better without hiring a stylist |

---

## 5. USER GOALS

- "I need an outfit for my job interview tomorrow"
- "I don't know what's trending right now"
- "Is this outfit appropriate for a wedding?"
- "I have clothes but don't know how to combine them"
- "I want honest feedback on what I'm wearing"

---

## 6. CORE FEATURES (MVP)

| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| 1 | AI Outfit Generator | Generate complete outfit based on occasion, style, season, weather | P0 |
| 2 | Chat Stylist (Fuse) | Multi-turn AI fashion chat advisor | P0 |
| 3 | Rate My Outfit | Upload photo, get AI score + feedback | P0 |
| 4 | Trending Styles | 6 curated trend cards with real fashion images | P0 |
| 5 | Wardrobe Manager | Add, view, filter, delete clothing items | P1 |
| 6 | Authentication | Email signup/login + Google OAuth | P0 |
| 7 | Dashboard | Central hub linking all features + stats | P0 |

---

## 7. OUT OF SCOPE (NOT BUILDING)

- ❌ Shopping / ecommerce / cart
- ❌ Price tags or product links
- ❌ AR try-on
- ❌ Social feed / live streaming
- ❌ Mobile app (iOS/Android)
- ❌ Payment gateway
- ❌ Admin dashboard
- ❌ Push notifications

---

## 8. USER FLOWS

### 8.1 New User Flow
```
Land on / → Read features → Click "Get Started"
→ /signup → Enter details OR Google OAuth
→ Confirm email → /login → /dashboard
```

### 8.2 Generate Outfit Flow
```
/dashboard → Click "Generate Outfit"
→ /dashboard/generate → Select filters (occasion, style, season, weather, temp)
→ Click "Generate Outfit" → View AI result + inspiration images
→ Save outfit (stored in Supabase) OR regenerate
```

### 8.3 Chat Stylist Flow
```
/dashboard → Click "Chat Stylist"
→ /chat → See Fuse greeting + suggestion chips
→ Type question OR click suggestion → Receive AI reply
→ Continue multi-turn conversation
```

### 8.4 Rate Outfit Flow
```
/dashboard → Click "Rate My Outfit"
→ /rate → Upload photo → (Optional) Enter occasion
→ Click "Rate This Outfit" → View score + feedback
→ Save or try again
```

### 8.5 Wardrobe Flow
```
/dashboard → Click "My Wardrobe" → /wardrobe
→ Click "+ Add Item" → Fill form → Save
→ View items grouped by category → Delete if needed
```

---

## 9. FEATURE DETAILS

### 9.1 AI Outfit Generator

**Input filters:**
- Style: Basic, Classic, Sporty, Glamorous, Cozy, Misty
- Occasion: 12 options across Casual / Work / Formal / Active
- Season: Spring, Summer, Autumn, Winter
- Weather: Cloudy, Rainy, Sunny, Thunderstorms, Windy, Foggy
- Temperature: Range slider 0–40°C

**Output:**
- Top, Bottom, Shoes, Accessories (text descriptions)
- Color palette (3 colors)
- Styling tip
- 4 Unsplash inspiration images

**AI:** Google Gemini 1.5 Flash

---

### 9.2 Chat Stylist (Fuse)

**Persona:** Fuse — warm, knowledgeable, non-judgmental AI stylist  
**Capability:** Multi-turn conversation with context (last 12 messages)  
**Starters:** 4 pre-built suggestion questions  
**AI:** Google Gemini 1.5 Flash  

---

### 9.3 Rate My Outfit

**Input:** Photo upload (jpg/png, max 10MB) + optional occasion text  
**Output:**
- Score: 1–10
- Verdict: Excellent / Good / Okay / Needs Work
- Positives: up to 3 bullet points
- Suggestions: up to 3 bullet points
- Pro Tip: 1 actionable tip

**AI:** Google Gemini 1.5 Flash Vision (multimodal)

---

### 9.4 Trending Styles

**6 hardcoded trends:**
1. Quiet Luxury
2. Coastal Grandmother
3. Corporate Chic
4. Y2K Revival
5. Boho Modern
6. Streetwear Luxe

Each trend: name + description + 3 Unsplash images  
**Images:** Unsplash API (free tier)

---

### 9.5 Wardrobe Manager

**Fields per item:** Name, Category, Color, Tags  
**Categories:** Top, Bottom, Dress, Shoes, Accessories, Outerwear  
**Operations:** Add, View (grouped by category), Filter by category, Search, Delete  
**Storage:** Supabase `wardrobe_items` table  
**Auth:** Required — users see only their own items (RLS)

---

### 9.6 Authentication

**Methods:** Email + password, Google OAuth  
**Provider:** Supabase Auth  
**On signup:** Auto-create profile row via DB trigger  
**Protected routes:** /dashboard, /wardrobe (redirect to /login)  
**Session:** Managed by Supabase client (persistent)

---

## 10. NON-FUNCTIONAL REQUIREMENTS

| Category | Requirement |
|----------|-------------|
| Performance | FCP < 1.5s, LCP < 2.5s |
| Availability | 99.9% uptime (Vercel SLA) |
| Security | RLS on all DB tables, env vars never exposed client-side |
| Scalability | Vercel auto-scales, Supabase free tier supports 500MB |
| Cost | ₹0 — all free tier services |
| Browser support | Chrome, Firefox, Safari, Edge (last 2 versions) |
| Mobile | Fully responsive, tested 375px–1440px |
| Accessibility | WCAG AA minimum |

---

## 11. SUCCESS METRICS

| Metric | Target |
|--------|--------|
| Outfit generations per session | > 2 |
| Chat messages per session | > 4 |
| Wardrobe items added per user | > 3 |
| Bounce rate on landing | < 50% |
| Signup conversion | > 15% of visitors |

---

## 12. TECH STACK SUMMARY

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Supabase PostgreSQL |
| Auth | Supabase Auth |
| AI | Google Gemini 1.5 Flash |
| Images | Unsplash API |
| Deploy | Vercel |
| Cost | ₹0 |

