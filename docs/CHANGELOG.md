# Changelog

All notable changes to the **Fashion Fusion** codebase are documented below.

---

## [1.0.0] - 2026-07-13

### Added
- **Boilerplate & Layouts:** Initialized Next.js 14, Tailwind, DM Sans/Cormorant fonts, sticky navigation headers, mobile navigation bar, and custom scrollbars.
- **Supabase & Auth:** Added sign-in, sign-up forms, OAuth redirect route, cookie-based session middleware, and user profiles table integration.
- **Style Onboarding:** Created Style Persona Quiz onboarding flow with automated style preference sync.
- **Digital closet:** Built visual inventory grid, image upload zones, and Gemini Vision Auto-Tagging classification services.
- **Outfit Coordinator:** Designed preferences filters, coordinate generation route, Unsplash search moodboards, weekly planner scheduler, and manual visual Mix & Match Canvas.
- **Chat Stylist:** Programmed Full-screen conversational panel with Fuse stylist instructions and Quick suggestion chips.
- **Rate My Outfit:** Added occasion rater, 120px circular score meter, critiques checklists, and styling pro tip cards.
- **Trending Styles:** Implemented Unsplash-powered fashion galleries with 1-hour cache protection rates and 3-image mosaic collage layouts.

### Changed
- **Styling System:** Migrated style colors, layout alignments, and typography weights to match custom design tokens.

### Fixed
- **Typescript Compilation:**
  - Removed unused variable imports from all modules (Lucide icons, unused states, unused package handles).
  - Replaced explicit `any` declarations with typed interfaces (`UserProfile`, `OutfitResult`, `User`, `Trend`).
  - Wrapped data fetching utilities in `useCallback` to prevent infinite React rendering loops.
  - Added null safety checks for persona calculations during profile onboarding.
  - Instantiated `useRouter` hooks inside outfit generator screens.
