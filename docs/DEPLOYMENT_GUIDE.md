# Deployment Guide

This document outlines the steps to host **Fashion Fusion** in a cloud production environment.

---

## 1. Hosting the Database on Supabase
1. **Production Project:** Create a new project in the Supabase Dashboard.
2. **Database Sync:** Execute the SQL scripts in `docs/DEVELOPMENT_GUIDE.md` inside the Supabase SQL editor.
3. **Storage Configuration:** 
   - Create a new bucket named `wardrobe`.
   - Toggle the bucket settings to **Public**.
   - Create a Storage Policy allowing authenticated users to insert files (`auth.role() = 'authenticated'`).

---

## 2. Hosting the Web App on Vercel
Vercel is the recommended hosting platform for Next.js App Router applications.

1. **Link Repository:** Import your Fashion Fusion project repository into Vercel.
2. **Configure Environment Variables:** Add the production keys matching your `.env.local` file:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY`
   - `NEXT_PUBLIC_UNSPLASH_ACCESS_KEY`
3. **Build Command:** Vercel automatically detects Next.js configurations. Ensure settings are:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. **Deploy:** Click **Deploy**. Vercel will build and assign a production URL (e.g. `https://fashion-fusion.vercel.app`).

---

## 3. Configuring OAuth Callbacks
If using Google or other OAuth providers:
1. Copy the Vercel production URL.
2. Go to **Supabase Dashboard > Auth > Redirect URLs**.
3. Add the callback URL: `https://your-app.vercel.app/api/auth/callback`.
4. Go to **Google Cloud Console > Credentials** and whitelist the redirect URL under authorized redirect domains.
