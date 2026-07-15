# Fashion Fusion — Technical Requirements Document (TRD)
**Version:** 1.0 | **Total Cost:** ₹0

---

## 1. SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────┐
│                        VERCEL (Free)                        │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐   │
│   │              NEXT.JS 14 APPLICATION                 │   │
│   │                                                     │   │
│   │   ┌──────────────┐    ┌──────────────────────────┐  │   │
│   │   │  FRONTEND    │    │  BACKEND (API Routes)    │  │   │
│   │   │  Pages/UI    │───▶│  /api/generate-outfit    │  │   │
│   │   │  Components  │    │  /api/chat-stylist        │  │   │
│   │   │  Tailwind    │    │  /api/rate-outfit         │  │   │
│   │   └──────────────┘    │  /api/trending            │  │   │
│   │                       └──────────┬───────────────┘  │   │
│   └───────────────────────────────── │ ─────────────────┘   │
│                                      │                       │
└──────────────────────────────────────│───────────────────────┘
                                       │
              ┌────────────────────────┼────────────────────┐
              │                        │                    │
              ▼                        ▼                    ▼
   ┌─────────────────┐    ┌─────────────────────┐  ┌──────────────┐
   │  SUPABASE       │    │  GOOGLE GEMINI      │  │  UNSPLASH    │
   │  (Free)         │    │  1.5 Flash (Free)   │  │  API (Free)  │
   │                 │    │                     │  │              │
   │  PostgreSQL DB  │    │  Text generation    │  │  Fashion     │
   │  Auth (OAuth)   │    │  Vision (images)    │  │  images      │
   │  RLS Policies   │    │  Chat (multi-turn)  │  │  search      │
   └─────────────────┘    └─────────────────────┘  └──────────────┘
```

---

## 2. TECH STACK

### 2.1 Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 14.x | React framework, App Router, SSR/SSG |
| React | 18.x | UI component library |
| TypeScript | 5.x | Static type checking |
| Tailwind CSS | 3.x | Utility-first CSS framework |
| Lucide React | latest | Icon library |

### 2.2 Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js API Routes | 14.x | Serverless API endpoints |
| Node.js | 18.x+ | Runtime (via Vercel) |

### 2.3 Database & Auth
| Technology | Tier | Purpose |
|-----------|------|---------|
| Supabase PostgreSQL | Free | Primary database |
| Supabase Auth | Free | Email + Google OAuth |
| Supabase JS SDK | 2.x | Client + server DB access |
| Row Level Security | Built-in | Data isolation per user |

### 2.4 AI
| Technology | Model | Purpose | Cost |
|-----------|-------|---------|------|
| Google Gemini | gemini-1.5-flash | Outfit generation | Free |
| Google Gemini | gemini-1.5-flash | AI chat | Free |
| Google Gemini | gemini-1.5-flash | Image rating (vision) | Free |

### 2.5 External APIs
| API | Purpose | Free Limit | Cost |
|-----|---------|-----------|------|
| Unsplash | Fashion images | 50 req/hr | Free |

### 2.6 Deployment
| Platform | Purpose | Cost |
|---------|---------|------|
| Vercel | Hosting + CDN + Serverless | Free |
| GitHub | Source control | Free |

---

## 3. ENVIRONMENT CONFIGURATION

### 3.1 Environment Variables
```env
# Supabase — get from: supabase.com → project → Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciO...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciO...  ← NEVER expose client-side

# Google Gemini — get from: aistudio.google.com → Get API Key
GEMINI_API_KEY=AIzaSy...  ← NEVER expose client-side

# Unsplash — get from: unsplash.com/developers → New Application
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=abc123...
```

### 3.2 Variable Exposure Rules
| Variable | Client-side | Server-side |
|----------|------------|-------------|
| NEXT_PUBLIC_SUPABASE_URL | ✅ Safe | ✅ |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | ✅ Safe | ✅ |
| SUPABASE_SERVICE_ROLE_KEY | ❌ NEVER | ✅ Only |
| GEMINI_API_KEY | ❌ NEVER | ✅ Only |
| NEXT_PUBLIC_UNSPLASH_ACCESS_KEY | ✅ Safe | ✅ |

---

## 4. EXTERNAL API SPECIFICATIONS

### 4.1 Google Gemini 1.5 Flash

**Get API Key:** https://aistudio.google.com → Get API Key (no credit card)

**Endpoint:**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={GEMINI_API_KEY}
Content-Type: application/json
```

**Text Request:**
```json
{
  "contents": [
    { "parts": [{ "text": "Your prompt here" }] }
  ],
  "generationConfig": {
    "temperature": 0.7,
    "maxOutputTokens": 800
  }
}
```

**Chat Request (with history):**
```json
{
  "system_instruction": {
    "parts": [{ "text": "System prompt here" }]
  },
  "contents": [
    { "role": "user", "parts": [{ "text": "User message" }] },
    { "role": "model", "parts": [{ "text": "AI reply" }] },
    { "role": "user", "parts": [{ "text": "Follow up" }] }
  ],
  "generationConfig": {
    "temperature": 0.8,
    "maxOutputTokens": 500
  }
}
```

**Vision Request (image analysis):**
```json
{
  "contents": [{
    "parts": [
      {
        "inline_data": {
          "mime_type": "image/jpeg",
          "data": "base64encodedstring"
        }
      },
      { "text": "Analyze this image..." }
    ]
  }],
  "generationConfig": {
    "temperature": 0.4,
    "maxOutputTokens": 600
  }
}
```

**Response structure:**
```json
{
  "candidates": [{
    "content": {
      "parts": [{ "text": "AI response here" }]
    }
  }]
}
```

**Extract text:**
```typescript
const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
```

**Free limits:**
- 15 requests per minute
- 1,000,000 tokens per day
- No credit card required

---

### 4.2 Unsplash API

**Get Key:** https://unsplash.com/developers → Register → New Application

**Endpoint:**
```
GET https://api.unsplash.com/search/photos
  ?query=fashion+outfit
  &per_page=4
  &orientation=portrait
Authorization: Client-ID {NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}
```

**Response — extract image URLs:**
```typescript
const images = data.results.map((img: any) => ({
  id: img.id,
  url: img.urls.regular,      // full size
  thumb: img.urls.thumb,      // thumbnail
  alt: img.alt_description,
  photographer: img.user.name,
}))
```

**Free limits:** 50 requests per hour

---

### 4.3 Supabase

**Get credentials:** https://supabase.com → New Project → Settings → API

**Client setup:**
```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

**Common operations:**
```typescript
// Auth: Sign up
await supabase.auth.signUp({ email, password })

// Auth: Sign in
await supabase.auth.signInWithPassword({ email, password })

// Auth: Google OAuth
await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: '/dashboard' } })

// Auth: Get current user
const { data: { user } } = await supabase.auth.getUser()

// Auth: Sign out
await supabase.auth.signOut()

// DB: Insert
await supabase.from('wardrobe_items').insert({ user_id, name, category })

// DB: Select (filtered)
await supabase.from('wardrobe_items').select('*').eq('user_id', user.id)

// DB: Delete
await supabase.from('wardrobe_items').delete().eq('id', itemId)
```

**Free limits:** 500MB database, 50MB file storage, unlimited reads

---

## 5. DEPLOYMENT

### 5.1 Vercel Setup

**Step 1 — Install CLI:**
```bash
npm install -g vercel
```

**Step 2 — Deploy:**
```bash
cd fashion-fusion
vercel
# Answer prompts: new project, root directory ./, no overrides
```

**Step 3 — Add environment variables:**
```
vercel.com → Project → Settings → Environment Variables
Add all 5 variables from .env.local
```

**Step 4 — Production deploy:**
```bash
vercel --prod
```

**Result:** Live at `https://fashion-fusion-xxx.vercel.app`

---

### 5.2 Vercel Free Tier Limits
| Resource | Free Limit |
|----------|-----------|
| Bandwidth | 100 GB/month |
| Serverless function executions | 100,000/month |
| Build time | 6,000 min/month |
| Custom domains | Unlimited |
| SSL | Auto (free) |
| CDN | Global edge network |

---

## 6. LOCAL DEVELOPMENT

### 6.1 Prerequisites
| Tool | Version | Install |
|------|---------|---------|
| Node.js | 18+ | nodejs.org |
| npm | 9+ | comes with Node |
| Git | any | git-scm.com |
| VS Code | any | code.visualstudio.com |

### 6.2 Setup Commands
```bash
# 1. Create project
npx create-next-app@14 fashion-fusion --typescript --tailwind --app --no-src-dir

# 2. Enter project
cd fashion-fusion

# 3. Install dependencies
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs lucide-react

# 4. Create env file
cp .env.example .env.local
# Fill in your real API keys

# 5. Run development server
npm run dev
# Open http://localhost:3000

# 6. Build for production (test before deploy)
npm run build

# 7. Deploy
vercel --prod
```

---

## 7. PROJECT FILE STRUCTURE

```
fashion-fusion/
│
├── app/                          ← Next.js App Router
│   ├── (auth)/
│   │   ├── login/page.tsx        ← Login page
│   │   └── signup/page.tsx       ← Signup page
│   ├── dashboard/
│   │   ├── page.tsx              ← Dashboard home
│   │   └── generate/page.tsx     ← Outfit generator
│   ├── chat/page.tsx             ← AI chat stylist
│   ├── rate/page.tsx             ← Rate my outfit
│   ├── trending/page.tsx         ← Trending styles
│   ├── wardrobe/page.tsx         ← Wardrobe manager
│   ├── api/                      ← Backend API routes
│   │   ├── generate-outfit/route.ts
│   │   ├── chat-stylist/route.ts
│   │   ├── rate-outfit/route.ts
│   │   └── trending/route.ts
│   ├── layout.tsx                ← Root layout
│   ├── page.tsx                  ← Landing page
│   ├── globals.css               ← Global styles
│   └── not-found.tsx             ← 404 page
│
├── components/                   ← Reusable UI components
│   ├── Navbar.tsx
│   ├── BottomNav.tsx
│   ├── OutfitCard.tsx
│   ├── StatsCard.tsx
│   ├── ChipGroup.tsx
│   ├── FilterPanel.tsx
│   ├── SkeletonCard.tsx
│   └── Toast.tsx
│
├── lib/                          ← Utility / helper files
│   ├── supabase.ts               ← Supabase client
│   └── unsplash.ts               ← Unsplash helper
│
├── public/                       ← Static assets
│   └── favicon.ico
│
├── .env.local                    ← Your secret keys (never commit)
├── .env.example                  ← Template (safe to commit)
├── .gitignore                    ← Must include .env.local
├── next.config.js                ← Next.js config
├── tailwind.config.ts            ← Tailwind config
├── tsconfig.json                 ← TypeScript config
└── README.md                     ← Project docs
```

---

## 8. SECURITY REQUIREMENTS

| Threat | Mitigation |
|--------|-----------|
| API key exposure | Gemini key in server-only API routes, never NEXT_PUBLIC_ |
| Unauthorized DB access | RLS policies on all Supabase tables |
| SQL injection | Supabase SDK uses parameterized queries |
| XSS | Next.js auto-escapes JSX output |
| CSRF | Supabase JWT token-based auth |
| Oversized uploads | 10MB client-side validation |
| Env file commit | .env.local in .gitignore |
| Session hijack | Supabase handles token refresh |

---

## 9. PERFORMANCE REQUIREMENTS

| Metric | Target | How |
|--------|--------|-----|
| FCP | < 1.5s | Font preload, skeleton loaders |
| LCP | < 2.5s | Image optimization (Next Image) |
| CLS | < 0.1 | Skeleton prevents layout shift |
| API response | < 3s | Gemini avg ~1.5s, Unsplash ~0.5s |
| Bundle size | < 200KB JS | Code splitting (App Router) |
| Images | Optimized | Next.js Image + Unsplash CDN |

---

## 10. BROWSER SUPPORT

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Mobile Chrome | 90+ |
| Mobile Safari | 14+ |

---

## 11. FREE TIER COST SUMMARY

| Service | What's Free | Monthly Limit |
|---------|------------|---------------|
| Vercel | Hosting + CDN + SSL | 100GB bandwidth |
| Supabase | DB + Auth | 500MB storage |
| Google Gemini | AI text + vision | 1M tokens/day |
| Unsplash | Fashion images | 50 req/hr |
| GitHub | Source control | Unlimited public repos |
| **TOTAL COST** | | **₹0 / $0** |

---

## 12. API KEYS REFERENCE TABLE

| Key | Where to Get | Free? | Card Required? |
|-----|-------------|-------|---------------|
| GEMINI_API_KEY | aistudio.google.com | ✅ | ❌ No |
| NEXT_PUBLIC_UNSPLASH_ACCESS_KEY | unsplash.com/developers | ✅ | ❌ No |
| NEXT_PUBLIC_SUPABASE_URL | supabase.com → Settings → API | ✅ | ❌ No |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | supabase.com → Settings → API | ✅ | ❌ No |
| SUPABASE_SERVICE_ROLE_KEY | supabase.com → Settings → API | ✅ | ❌ No |

