# Authentication Guide

This document describes how user accounts, OAuth providers, route access controls, and session persistence are managed in **Fashion Fusion**.

---

## 1. Supabase Auth Integration
Fashion Fusion uses **Supabase Auth** to manage user registrations, password hashing, and OAuth tokens.
- We support email/password sign-up and login.
- Integration endpoints communicate via Supabase client libraries initialized in `/lib/supabase/client.ts` (browser client) and `/lib/supabase/server.ts` (server cookies client).

---

## 2. Cookie-Based Session State
To ensure Server Actions and API Routes can securely read authentication credentials, we sync session tokens via browser cookies.
- When a user logs in, Supabase sets a session token.
- Sub-pages read these cookies using Next.js header helpers to authenticate user profile queries.

---

## 3. Middleware Route Blocker
A central `middleware.ts` intercepts all routing transitions to protect private views:
- Public Routes: `/`, `/login`, `/signup`, `/api/auth/callback`
- Protected Routes: `/dashboard`, `/wardrobe`, `/chat`, `/rate`, `/trending`, `/onboarding`

If a user tries to access a protected route without a valid Supabase session cookie, the middleware intercepts the request and redirects them to `/login`. It also refreshes the session token in the cookies automatically.

---

## 4. Google OAuth Redirect Callback
For social OAuth logins (e.g. Google), the redirect is routed to our API endpoint `/api/auth/callback/route.ts`:
1. The user logs in via the Google auth window.
2. Google redirects back to `/api/auth/callback?code=xxxx`.
3. Our server handler exchanges the auth code for a valid Supabase session token.
4. The handler writes the session cookies and redirects the user to the `/dashboard`.
