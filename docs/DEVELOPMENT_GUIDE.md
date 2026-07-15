# Development Guide

Follow these instructions to run **Fashion Fusion** in a local development environment.

---

## 1. Prerequisites
Ensure you have the following installed on your machine:
- **Node.js** (v18.x or v20.x recommended)
- **npm** (v9.x or later)
- A **Supabase** free account
- A **Gemini** developer API key (from Google AI Studio)
- An **Unsplash** developer access key

---

## 2. Environment Configuration
Create a `.env.local` file in the root folder and add the following keys:

```ini
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key

# Gemini AI Configuration
GEMINI_API_KEY=your-gemini-api-key

# Unsplash Integration Configuration
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=your-unsplash-developer-access-key
```

---

## 3. Dependency Installation
Run the following command to download NPM dependencies:
```bash
npm install
```

---

## 4. Supabase SQL Database Setup
Open the SQL Editor in your Supabase dashboard and run the table creation script:

```sql
-- 1. Create Profiles Table
CREATE TABLE profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  username text,
  style_preferences text[],
  created_at timestamp with time zone DEFAULT now()
);

-- 2. Create Wardrobe Items Table
CREATE TABLE wardrobe_items (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  category text NOT NULL,
  color text,
  tags text[],
  image_url text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- 3. Create Saved Outfits Table
CREATE TABLE saved_outfits (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  occasion text NOT NULL,
  items jsonb NOT NULL,
  ai_suggestion text,
  created_at timestamp with time zone DEFAULT now()
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE wardrobe_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_outfits ENABLE ROW LEVEL SECURITY;
```

---

## 5. Local Server Execution
Start the Next.js development server:
```bash
npm run dev
```
Open your browser at [http://localhost:3000](http://localhost:3000).

---

## 6. Build Validation Check
Before committing code, verify TypeScript and ESLint compliance by building the application:
```bash
npm run build
```
