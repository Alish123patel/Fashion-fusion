# Fashion Fusion — Frontend Requirements Document (FRD)
**Version:** 1.0 | **Stack:** Next.js 14, TypeScript, Tailwind CSS

---

## 1. DESIGN SYSTEM

### 1.1 Colors
```
--white:          #FFFFFF   primary background
--grey-light:     #F5F5F5   alt bg, inputs
--grey-border:    #EBEBEB   borders, dividers
--charcoal:       #1A1A1A   text, dark buttons, bottom nav
--text-secondary: #6B6B6B   subtitles
--text-muted:     #A0A0A0   placeholders
--blue-accent:    #2563EB   active chips, send btn
--neon-green:     #AAEE35   primary CTA
--gold:           #BFA07A   logo, hover accents
--green-score:    #22C55E   score 8–10
--amber-score:    #F59E0B   score 6–7
--red-score:      #EF4444   score 1–5
--star-color:     #F5A623   rating stars
```

### 1.2 Typography
```
Cormorant Garamond (Google Fonts):
  H1:      56–72px  weight 900
  H2:      32–40px  weight 700
  Stats:   28–64px  weight 700

DM Sans (Google Fonts):
  Body:       14–16px  weight 400
  Card title: 20–26px  weight 700
  Button:     14px     weight 600
  Tag:        11–13px  weight 500
  Micro:      11px uppercase, letter-spacing 0.08em
```

### 1.3 Spacing
```
4 | 8 | 12 | 16 | 24 | 32 | 48 | 64 | 96  (all in px)
```

### 1.4 Border Radius
```
Pill:    100px
Cards:   24px (large) / 20px (medium) / 16px (small)
Inputs:  12px
Avatar:  50%
```

### 1.5 Shadows
```
Card default:  0 2px 12px rgba(0,0,0,0.06)
Card hover:    0 12px 32px rgba(0,0,0,0.10)
Modal:         0 24px 64px rgba(0,0,0,0.14)
```

### 1.6 Animations
```
Card hover:    translateY(-4px) + shadow, 0.25s cubic-bezier(0.4,0,0.2,1)
Button hover:  translateY(-1px) + brightness(1.05), 0.2s
Page enter:    fadeUp opacity 0→1 + translateY(16→0), 0.4s
Chat bubble:   slideIn from bottom, 0.3s
Typing dots:   bounce staggered 0.15s each
Skeleton:      shimmer left→right, 1.5s infinite
Bottom sheet:  slideUp, 0.3s
```

---

## 2. BREAKPOINTS

```
Mobile:   < 768px
Tablet:   768px – 1024px
Desktop:  > 1024px
```

---

## 3. GLOBAL COMPONENTS

### 3.1 Navbar (Desktop + Tablet)
| Property | Value |
|----------|-------|
| Position | Fixed top, z-50 |
| Height | 64px |
| Background | #FFFFFF |
| Border-bottom | 1px solid #EBEBEB |

- Left: logo icon + "Fashion Fusion"
- Center: 6 nav links
- Right: Sign In pill OR avatar if logged in
- Mobile: hidden (replaced by bottom nav)

---

### 3.2 Bottom Nav (Mobile only)
| Property | Value |
|----------|-------|
| Position | Fixed bottom, z-50 |
| Height | 72px |
| Background | #1A1A1A |
| Border-radius | 24px 24px 0 0 |

- 5 icons: Home, Sparkles, MessageCircle, TrendingUp, User
- Active: white icon + blue (#2563EB) bg pill + white dot
- Inactive: rgba(255,255,255,0.35)
- Hidden on /chat page

---

### 3.3 Page Wrapper
```
Max-width:      1200px, margin 0 auto
Padding:        0 24px (desktop) / 0 16px (mobile)
Padding-top:    80px (navbar offset)
Padding-bottom: 96px (mobile — bottom nav offset)
```

---

## 4. REUSABLE COMPONENTS

### 4.1 Chip / Tag Pill
| State | Background | Border | Color |
|-------|-----------|--------|-------|
| Default | #F0F0F0 | 1px #E0E0E0 | #1A1A1A |
| Hover | #FFFFFF | 1px #2563EB | #2563EB |
| Selected | #2563EB | none | #FFFFFF |
| Disabled | #F5F5F5 | 1px #EBEBEB | #A0A0A0 |

```
Padding: 7px 16px | Radius: 100px | Font: 13px 500 | Transition: 0.15s
```

---

### 4.2 Buttons

| Type | Background | Color | Use case |
|------|-----------|-------|----------|
| Primary | #AAEE35 | #1A1A1A | Main CTA (Generate, Apply, Save) |
| Dark | #1A1A1A | #FFFFFF | Sign In, secondary actions |
| Ghost | transparent | #1A1A1A | Cancel, See Trends |
| Blue | #2563EB | #FFFFFF | Send, active states |

All: padding 14px 32px, radius 100px, font 14px 600

---

### 4.3 Input Field
```
Background: #F5F5F5 | Border: 1.5px transparent
Radius: 12px | Padding: 12px 18px | Font: 14px
Focus: border #2563EB | Transition: 0.2s
```

---

### 4.4 Base Card
```
Background: #FFFFFF | Border: 1px #EBEBEB
Radius: 24px | Padding: 24px
Shadow: 0 2px 12px rgba(0,0,0,0.06)
Hover: translateY(-4px) + shadow increase
```

---

### 4.5 Stats Card (Dark)
```
Background: #1A1A1A | Radius: 20px | Padding: 16px 20px
Top: icon + label (12px white/50% uppercase)
Bottom: large number (28px Cormorant white)
```

---

### 4.6 Outfit Card
```
Radius: 24px | Overflow: hidden | Border: 1px #EBEBEB

IMAGE AREA (320px desktop / 240px mobile):
  - Object-fit: cover
  - Floating category pills (absolute left, stacked):
    rgba(255,255,255,0.9) + blur(8px) | Labels: TOP/BOTTOM/SHOES
  - Rating badge (absolute top-right): ★ 4.1

INFO AREA (padding 20px 24px):
  - Category label: 12px uppercase #6B6B6B
  - Outfit name: 24px Cormorant Bold
  - Tag pills: Weather + Temp + Event
  - Description: 14px #6B6B6B, 2 lines
  - Buttons: [Get AI Tips] dark + [Save Outfit] neon green
```

---

### 4.7 Skeleton Loader
```
Background: shimmer gradient #F0F0F0 → #E8E8E8 → #F0F0F0
Animation: 1.5s infinite | Radius: matches component
```

---

### 4.8 Toast Notification
```
Position: top-right desktop / top-center mobile
Width: 320px | Radius: 14px | Padding: 16px 20px
Auto-dismiss: 4s
Types: success (#22C55E) / error (#EF4444) / info (#2563EB)
```

---

### 4.9 Filter Bottom Sheet (Mobile)
```
Position: fixed bottom, full width | z-index: 100
Background: #FFFFFF | Radius: 24px 24px 0 0
Padding: 28px 24px | Max-height: 80vh
Backdrop: rgba(0,0,0,0.4) | Animation: slideUp 0.3s
```

---

## 5. PAGES

---

### 5.1 Landing Page `/`

**Components used:** Navbar, OutfitCard, FeatureCard, StatsRow, Toast

| Section | Desktop | Mobile |
|---------|---------|--------|
| Hero | 2-col (text left, image right) | Stacked (text → image) |
| Features | 3-col grid | 1-col stack |
| How it works | 3-col numbered | 1-col stack |
| CTA Banner | Centered dark section | Same |

**States:** Skeleton for hero image on load

---

### 5.2 Login `/login`

**Components:** Centered card (max 440px), inputs, buttons, Google OAuth btn

| Element | Spec |
|---------|------|
| Card | White, radius 28px, shadow modal, padding 40px |
| Google btn | White bg, #EBEBEB border, Google SVG icon |
| Divider | `─── or ───` line |
| Error | Red 13px text below password |

**States:** Default / Loading (spinner in button) / Error / Redirect

---

### 5.3 Signup `/signup`

Same card layout as login.  
**Extra field:** Username (with User icon prefix)  
**Success state:** Replace form → confirmation screen (icon + message + link)

---

### 5.4 Dashboard `/dashboard`

**Auth required:** Yes → redirect /login  
**Components:** Navbar, StatsCard, FeatureCard, OutfitCard (trending preview)

| Section | Desktop grid | Mobile |
|---------|-------------|--------|
| Greeting | Full width | Full width |
| Stats row | 3 inline cards | Horizontal scroll |
| Quick Actions | 2-col, 5 cards | 2-col smaller |
| Trending preview | 3-col | Horizontal scroll |

---

### 5.5 Generate Outfit `/dashboard/generate`

**Components:** FilterPanel, ChipGroup, OutfitCard, SkeletonCard

| Layout | Desktop | Mobile |
|--------|---------|--------|
| Structure | 2-col split | Stacked |
| Filters | Left panel (#F5F5F5) | Full width + collapsible |
| Result | Right panel | Below filters |
| Inspiration | 2x2 grid | Horizontal scroll |

**Filter sections:**
1. Style chips (6)
2. Occasion grouped list (12 items, 4 groups)
3. Season icon chips (4)
4. Weather chips (6)
5. Temperature range slider (0–40°C)

**States:** Empty (instruction text) / Loading (spinner) / Result / Error toast

---

### 5.6 Chat Stylist `/chat`

**Components:** ChatHeader, MessageBubble, TypingIndicator, SuggestionChips, ChatInput  
**Layout:** Full screen, no page padding  
**Bottom nav:** Hidden on mobile

| Element | Spec |
|---------|------|
| Header | White bg, blue avatar, green online dot |
| Messages bg | #F9F9F9 |
| User bubble | #2563EB, right, radius 20 20 4 20 |
| AI bubble | White, #EBEBEB border, left, radius 20 20 20 4 |
| Typing | White bubble + 3 bouncing blue dots |
| Input | #F5F5F5 rounded-full + blue send circle (44px) |
| Suggestions | 4 white cards, 2x2 grid, hover blue border |

**Behaviour:** Auto-scroll bottom on new msg, Enter key sends, last 12 msgs sent as context

---

### 5.7 Rate My Outfit `/rate`

**Components:** UploadZone, OccasionInput, ScoreCircle, FeedbackPanel

| Layout | Desktop | Mobile |
|--------|---------|--------|
| Structure | 2-col (upload left, result right) | Stacked |

| Element | Spec |
|---------|------|
| Upload zone | Dashed border, #F9F9F9, drag+drop, click |
| Preview | Max-height 280px, radius 16px |
| Validation | Max 10MB, jpg/png only, client-side |
| Score circle | 120px, color-coded border + number |
| Score colors | 8–10 green / 6–7 amber / 1–5 red |
| Pro tip | Dark card (#1A1A1A) + blue left border |

---

### 5.8 Trending `/trending`

**Components:** CategoryTabs, TrendCard, SkeletonCard

| Element | Spec |
|---------|------|
| Category tabs | Horizontal pills, active = blue |
| Trend card | 3-image mosaic (200px desktop / 160px mobile) + info |
| Grid | 3-col desktop / 2-col tablet / 1-col mobile |
| Loading | 3 skeleton cards |

---

### 5.9 Wardrobe `/wardrobe`

**Auth required:** Yes → redirect /login  
**Components:** SearchInput, ChipGroup, AddItemForm, WardrobeItemCard

| Element | Spec |
|---------|------|
| Add form | Slide down, white card, 4 fields |
| Item grid | 4-col desktop / 3-col tablet / 2-col mobile |
| Item card | Icon circle + name + color + tags + Remove btn |
| Empty state | Icon + heading + Add First Item button |
| Search | Client-side filter on item name |

---

## 6. LOADING & ERROR STATES

### Loading
| Component | Type |
|-----------|------|
| Hero image | Skeleton shimmer |
| Trending cards | 3 skeleton cards |
| Generate btn | Spinner + "Generating..." |
| Chat reply | 3-dot bounce indicator |
| Rate btn | Spinner + "Analyzing..." |
| Wardrobe grid | Skeleton grid |
| Dashboard stats | Skeleton cards |

### Errors
| Scenario | Display |
|----------|---------|
| Login failed | Red text below password |
| Signup failed | Red text below form |
| AI API failed | Error toast (red) |
| Image too large | Inline error below upload zone |
| Network error | Toast + retry button |
| Not authenticated | Redirect to /login |
| Not found | Custom 404 page |

---

## 7. FORM VALIDATION

| Field | Rule |
|-------|------|
| Email | Valid format |
| Password | Min 6 chars |
| Username | Min 2 chars |
| Image upload | Max 10MB, jpg/png |
| Item name | Required, min 2 chars |

---

## 8. ACCESSIBILITY

- All images: `alt` text
- Icon buttons: `aria-label`
- Inputs: `<label>` linked
- Focus: 2px solid #2563EB outline
- Contrast: WCAG AA minimum
- Keyboard: all elements Tab-reachable
- Semantic: nav, main, section, h1–h6

---

## 9. PERFORMANCE TARGETS

| Metric | Target |
|--------|--------|
| FCP | < 1.5s |
| LCP | < 2.5s |
| CLS | < 0.1 |
| Images | Next.js Image component |
| Fonts | preconnect + preload |

---

## 10. FILE STRUCTURE

```
app/
├── (auth)/login/page.tsx
├── (auth)/signup/page.tsx
├── dashboard/page.tsx
├── dashboard/generate/page.tsx
├── chat/page.tsx
├── rate/page.tsx
├── trending/page.tsx
├── wardrobe/page.tsx
├── layout.tsx
├── page.tsx
├── globals.css
└── not-found.tsx

components/
├── Navbar.tsx
├── BottomNav.tsx
├── OutfitCard.tsx
├── StatsCard.tsx
├── ChipGroup.tsx
├── FilterPanel.tsx
├── SkeletonCard.tsx
└── Toast.tsx

lib/
├── supabase.ts
└── unsplash.ts
```

---

## 11. DEPENDENCIES

| Package | Purpose |
|---------|---------|
| next@14 | Framework |
| react@18 | UI library |
| typescript@5 | Type safety |
| tailwindcss@3 | Styling |
| @supabase/supabase-js@2 | Auth + DB client |
| lucide-react | Icons |

