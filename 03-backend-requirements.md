# Fashion Fusion — Backend Requirements Document (BRD)
**Version:** 1.0 | **Stack:** Next.js 14 API Routes, Supabase, Google Gemini

---

## 1. ARCHITECTURE OVERVIEW

```
CLIENT (Browser)
     │
     ▼
NEXT.JS APP (Vercel)
     │
     ├── /app/api/*  ──────── API Route Handlers (serverless functions)
     │        │
     │        ├── → Google Gemini 1.5 Flash API  (AI text + vision)
     │        └── → Unsplash API                 (images)
     │
     └── /lib/supabase.ts ─── Supabase Client
              │
              ├── Supabase Auth    (login, signup, OAuth, sessions)
              └── Supabase DB      (PostgreSQL — profiles, wardrobe, outfits)
```

**No separate backend server.** All backend logic lives in Next.js API routes (serverless).

---

## 2. API ROUTES

---

### 2.1 POST `/api/generate-outfit`

**Purpose:** Generate a complete AI outfit suggestion

**Request Body:**
```json
{
  "occasion": "Job Interview",
  "style": "Classic",
  "season": "Autumn",
  "weather": "Rainy",
  "gender": "Women",
  "tempMin": 16,
  "tempMax": 22
}
```

**Processing:**
1. Validate all required fields present
2. Build prompt string from input
3. Call Gemini 1.5 Flash API
4. Parse JSON response
5. Return outfit object

**Gemini Prompt:**
```
You are an expert fashion stylist. Generate a complete outfit for:
Occasion: {occasion}
Style: {style}
Season: {season}
Weather: {weather}
Gender: {gender}
Temperature: {tempMin}–{tempMax}°C

Respond ONLY with valid JSON, no markdown:
{
  "outfit": {
    "top": "description",
    "bottom": "description",
    "shoes": "description",
    "accessories": ["item1", "item2"],
    "colors": ["color1", "color2", "color3"],
    "stylingTip": "one tip"
  },
  "outfitName": "Outfit display name",
  "category": "CASUAL WEAR or WORK WEAR etc",
  "searchQuery": "3-5 word Unsplash query"
}
```

**Success Response (200):**
```json
{
  "outfit": { ... },
  "outfitName": "Wet Weather Elegance",
  "category": "CASUAL WEAR",
  "searchQuery": "rainy day autumn outfit women"
}
```

**Error Response (500):**
```json
{ "error": "Generation failed. Please try again." }
```

**Gemini API Call:**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={GEMINI_API_KEY}

Body:
{
  "contents": [{ "parts": [{ "text": "prompt" }] }],
  "generationConfig": { "temperature": 0.7, "maxOutputTokens": 800 }
}
```

---

### 2.2 POST `/api/chat-stylist`

**Purpose:** Multi-turn AI fashion chat with Fuse persona

**Request Body:**
```json
{
  "messages": [
    { "role": "user", "content": "What should I wear to a wedding?" },
    { "role": "assistant", "content": "For a wedding..." },
    { "role": "user", "content": "What about shoes?" }
  ]
}
```

**Processing:**
1. Receive messages array (last 12 max)
2. Convert to Gemini format (assistant → model)
3. Attach system instruction
4. Call Gemini 1.5 Flash API
5. Return reply text

**System Instruction:**
```
You are Fuse, a warm and knowledgeable AI fashion stylist for Fashion Fusion.
Help users with outfit choices, styling tips, occasion dressing, color coordination,
and fashion trends. Be concise (3–5 sentences max), friendly, and practical.
Never judgmental. Always offer alternatives. Use fashion terminology naturally.
```

**Gemini API Call:**
```json
{
  "system_instruction": { "parts": [{ "text": "system prompt" }] },
  "contents": [
    { "role": "user", "parts": [{ "text": "..." }] },
    { "role": "model", "parts": [{ "text": "..." }] }
  ],
  "generationConfig": { "temperature": 0.8, "maxOutputTokens": 500 }
}
```

**Success Response (200):**
```json
{ "reply": "For a beach wedding, I'd suggest..." }
```

**Error Response (500):**
```json
{ "reply": "Connection error. Please try again." }
```

---

### 2.3 POST `/api/rate-outfit`

**Purpose:** Analyze outfit photo and return AI score + feedback

**Request Body:**
```json
{
  "imageBase64": "base64encodedstring...",
  "occasion": "Job Interview"
}
```

**Processing:**
1. Validate imageBase64 present
2. Build multimodal Gemini request (image + text)
3. Call Gemini 1.5 Flash Vision API
4. Parse JSON response
5. Return rating object

**Gemini Vision Prompt:**
```
You are a professional fashion critic and stylist.
Analyze this outfit photo for: {occasion}

Respond ONLY with valid JSON, no markdown:
{
  "score": 7,
  "verdict": "Good",
  "positives": ["positive 1", "positive 2"],
  "improvements": ["improvement 1", "improvement 2"],
  "tip": "one actionable styling tip"
}

Rules:
- score: integer 1–10
- verdict: exactly one of: Excellent / Good / Okay / Needs Work
- positives: 2–3 items
- improvements: 2–3 items
- tip: one sentence
```

**Gemini API Call:**
```json
{
  "contents": [{
    "parts": [
      { "inline_data": { "mime_type": "image/jpeg", "data": "base64string" } },
      { "text": "prompt" }
    ]
  }],
  "generationConfig": { "temperature": 0.4, "maxOutputTokens": 600 }
}
```

**Success Response (200):**
```json
{
  "score": 8,
  "verdict": "Excellent",
  "positives": ["Great color coordination", "Appropriate for occasion"],
  "improvements": ["Consider adding a belt", "Shoes could be more formal"],
  "tip": "A structured blazer would elevate this look instantly."
}
```

**Error Response (500):**
```json
{ "error": "Rating failed. Please try again." }
```

---

### 2.4 GET `/api/trending`

**Purpose:** Fetch Unsplash images for 6 hardcoded fashion trends

**Request:** No body, no params

**Processing:**
1. Define 6 trend objects with name, description, searchQuery
2. For each trend: call Unsplash API with query
3. Extract 3 image URLs per trend
4. Return array of trend objects with images

**Trends Config:**
```javascript
const TRENDS = [
  { name: "Quiet Luxury",         query: "quiet luxury minimal fashion neutral",    description: "Understated elegance, premium neutrals." },
  { name: "Coastal Grandmother",  query: "coastal grandmother linen resort wear",   description: "Relaxed linen, ocean-inspired palette." },
  { name: "Corporate Chic",       query: "corporate chic tailored blazer office",   description: "Power dressing for modern professionals." },
  { name: "Y2K Revival",          query: "y2k fashion 2000s revival streetwear",    description: "Nostalgia meets Gen-Z energy." },
  { name: "Boho Modern",          query: "modern bohemian fashion editorial",        description: "Free-spirited silhouettes, contemporary edge." },
  { name: "Streetwear Luxe",      query: "streetwear luxury high fashion urban",    description: "High-low dressing at its finest." },
]
```

**Unsplash API Call:**
```
GET https://api.unsplash.com/search/photos
  ?query={encodeURIComponent(trend.query)}
  &per_page=3
  &orientation=portrait
Header: Authorization: Client-ID {NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}
```

**Success Response (200):**
```json
[
  {
    "name": "Quiet Luxury",
    "description": "Understated elegance...",
    "images": ["url1", "url2", "url3"]
  }
]
```

**Error handling:** If Unsplash fails for a trend → return empty images array, don't crash

---

## 3. DATABASE (Supabase PostgreSQL)

---

### 3.1 Table: `profiles`

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PRIMARY KEY, references auth.users | User ID from Supabase Auth |
| username | text | nullable | Display name |
| avatar_url | text | nullable | Google profile photo URL |
| style_preferences | text[] | nullable | Saved style tags |
| created_at | timestamp | DEFAULT now() | Auto |

**RLS:** Users can only SELECT / UPDATE / DELETE their own row (`auth.uid() = id`)

---

### 3.2 Table: `wardrobe_items`

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PRIMARY KEY, DEFAULT gen_random_uuid() | Auto |
| user_id | uuid | NOT NULL, FK → profiles(id) ON DELETE CASCADE | Owner |
| name | text | NOT NULL | e.g. "White Oxford Shirt" |
| category | text | nullable | Top/Bottom/Shoes/Dress/Accessories/Outerwear |
| color | text | nullable | e.g. "Navy Blue" |
| tags | text[] | nullable | e.g. ["casual","summer"] |
| created_at | timestamp | DEFAULT now() | Auto |

**RLS:** Users can only SELECT / INSERT / UPDATE / DELETE their own rows (`auth.uid() = user_id`)

---

### 3.3 Table: `saved_outfits`

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PRIMARY KEY, DEFAULT gen_random_uuid() | Auto |
| user_id | uuid | NOT NULL, FK → profiles(id) ON DELETE CASCADE | Owner |
| occasion | text | nullable | e.g. "Date Night" |
| items | jsonb | nullable | Full outfit JSON from AI |
| ai_suggestion | text | nullable | Styling tip |
| created_at | timestamp | DEFAULT now() | Auto |

**RLS:** Users can only SELECT / INSERT / DELETE their own rows (`auth.uid() = user_id`)

---

### 3.4 Full SQL Schema

```sql
-- Profiles
create table profiles (
  id uuid references auth.users primary key,
  username text,
  avatar_url text,
  style_preferences text[],
  created_at timestamp default now()
);

-- Wardrobe
create table wardrobe_items (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  name text not null,
  category text,
  color text,
  tags text[],
  created_at timestamp default now()
);

-- Saved Outfits
create table saved_outfits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  occasion text,
  items jsonb,
  ai_suggestion text,
  created_at timestamp default now()
);

-- RLS
alter table profiles enable row level security;
alter table wardrobe_items enable row level security;
alter table saved_outfits enable row level security;

-- Policies
create policy "own_profile" on profiles
  for all using (auth.uid() = id);

create policy "own_wardrobe" on wardrobe_items
  for all using (auth.uid() = user_id);

create policy "own_outfits" on saved_outfits
  for all using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();
```

---

## 4. AUTHENTICATION

**Provider:** Supabase Auth (built-in)

| Method | Flow |
|--------|------|
| Email + Password | Signup → confirm email → login → session |
| Google OAuth | Click → Supabase OAuth → Google consent → redirect to /dashboard |

**Session management:** Supabase JS client handles tokens + refresh automatically  
**Protected routes:** /dashboard, /wardrobe — check session server-side or client-side redirect  
**Sign out:** `supabase.auth.signOut()` → redirect to /

**Supabase Auth Config:**
- Confirm email: Enabled (user must verify)
- Google provider: Enabled (needs Google OAuth credentials)
- Redirect URL: `{SITE_URL}/dashboard`

---

## 5. ENVIRONMENT VARIABLES

| Variable | Used In | Source |
|----------|---------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | Client + Server | Supabase project settings |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client + Server | Supabase project settings |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Supabase project settings |
| `GEMINI_API_KEY` | Server only (API routes) | aistudio.google.com |
| `NEXT_PUBLIC_UNSPLASH_ACCESS_KEY` | Client + Server | unsplash.com/developers |

**Rules:**
- `NEXT_PUBLIC_*` = safe to expose client-side
- `GEMINI_API_KEY` = NEVER expose client-side (server only in API routes)
- `SUPABASE_SERVICE_ROLE_KEY` = NEVER expose client-side

---

## 6. ERROR HANDLING STRATEGY

All API routes must:
1. Wrap entire logic in `try/catch`
2. Log error to console (server-side only)
3. Return structured error response
4. Never expose raw error messages to client

**Standard error response:**
```json
{ "error": "Human-readable message. Please try again." }
```

**HTTP status codes:**
| Code | When |
|------|------|
| 200 | Success |
| 400 | Missing/invalid input |
| 401 | Not authenticated |
| 500 | AI API or server error |

---

## 7. API RATE LIMITS

| Service | Free Limit | Strategy |
|---------|-----------|---------|
| Gemini 1.5 Flash | 15 req/min, 1M tokens/day | Show error toast if hit |
| Unsplash | 50 req/hr | Cache trending results (1hr) |
| Supabase | 500MB DB, unlimited reads | No special handling needed |

---

## 8. SECURITY

| Concern | Implementation |
|---------|----------------|
| SQL injection | Supabase ORM (parameterized queries) |
| XSS | Next.js auto-escapes JSX |
| CSRF | Supabase handles via JWT tokens |
| API key exposure | Gemini key in server-only API routes |
| Data isolation | RLS policies on all tables |
| File upload abuse | Client-side 10MB limit + type check |
| Auth bypass | Supabase JWT verification on all DB ops |

---

## 9. BACKEND FILE STRUCTURE

```
app/api/
├── generate-outfit/route.ts   POST — AI outfit generation
├── chat-stylist/route.ts      POST — AI chat
├── rate-outfit/route.ts       POST — AI image rating
└── trending/route.ts          GET  — Unsplash trend images

lib/
├── supabase.ts                Supabase client
└── unsplash.ts                Unsplash helper function
```

---

## 10. EXTERNAL API SPECS

### Google Gemini 1.5 Flash
```
Base URL:  https://generativelanguage.googleapis.com/v1beta
Endpoint:  /models/gemini-1.5-flash:generateContent
Auth:      ?key={GEMINI_API_KEY} query param
Method:    POST
Cost:      FREE (15 req/min, 1M tokens/day)
```

### Unsplash
```
Base URL:  https://api.unsplash.com
Endpoint:  /search/photos
Auth:      Authorization: Client-ID {KEY} header
Method:    GET
Cost:      FREE (50 req/hr)
```

### Supabase
```
Auth:      @supabase/supabase-js client
DB:        PostgreSQL via Supabase SDK
Cost:      FREE (500MB, 50MB storage)
```

