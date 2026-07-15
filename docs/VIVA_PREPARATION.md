# Viva Preparation Guide

This guide compiles common technical questions and answers to prepare for internship evaluations or academic project reviews.

---

### Question 1: How does the application protect private pages and prevent unauthenticated access?
**Answer:** We enforce authentication checks at the routing layer using Next.js Edge Middleware (`middleware.ts`).
1. When a user requests a path (e.g. `/dashboard`), the middleware intercepts the transaction.
2. It retrieves the Supabase authentication tokens from the cookies.
3. If no token is found, or if it has expired, the middleware immediately intercepts the request and issues a redirect response to `/login`.
4. If a valid token exists, it refreshes the session variables and forwards the user to the destination.
This logic prevents client-side leaks since checks happen on the server-side before page hydration begins.

---

### Question 2: The Unsplash API has a free tier rate limit of 50 requests per hour. How did you design the system to prevent hitting this limit?
**Answer:** We implemented a server-side in-memory caching mechanism inside the Next.js API route (`/api/trending/route.ts`).
1. We define global variables `cachedTrends` and `lastCacheTime`.
2. When a GET request arrives, we check if `cachedTrends` exists and if the difference between the current time and `lastCacheTime` is less than 1 hour (3,600,000 milliseconds).
3. If fresh, we return the cached trend results immediately without calling Unsplash.
4. If expired, we trigger Unsplash Search queries in parallel, save the results into memory, update the timestamp, and return the data.
This reduces Unsplash API calls to exactly 6 queries per hour, protecting our limits.

---

### Question 3: Why did you choose to call the Gemini API via REST calls instead of downloading the official SDK, and how did you handle response formatting?
**Answer:** 
1. **REST Call Benefits:** Direct `fetch` calls to the Gemini API URL bypass heavy package dependencies (like `@google/generative-ai`), resulting in faster Vercel cold starts and smaller JS bundle footprints.
2. **JSON Format Enforcement:** We instruct the model in our prompt to respond *only* with raw JSON structures. To prevent compile crashes, we use a regex clean function: `text.replace(/```json/gi, "").replace(/```/gi, "").trim()` to strip any markdown fencing before executing `JSON.parse`.
3. **Low Temperature:** We use a `temperature: 0.2` config for classification vision tasks to ensure consistent output fields.

---

### Question 4: How does the "Rate My Outfit" vision system function behind the scenes?
**Answer:**
1. The user uploads a photo (JPG/PNG). The browser reads it as a Base64-encoded Data URL.
2. The user submits the form. The client posts the Base64 data and the target occasion (e.g., "Job Interview") to our serverless endpoint `/api/rate-outfit`.
3. The server formats this into a Gemini Vision inline part: `{ inline_data: { mime_type, data: base64 } }` and appends our detailed styling critique prompt.
4. Gemini Flash Vision analyzes the image, matches it to the occasion rules, and returns a JSON payload containing an integer score (1–10), positives, adjustments checklist, and styling tips.

---

### Question 5: What is the benefit of wrapping database functions in `useCallback` in React?
**Answer:** In React, functions defined inside components are recreated on every render. If these functions are included in the dependency arrays of `useEffect` hooks, they trigger infinite render cycles.
By wrapping DB fetchers (like `fetchItems` in `app/wardrobe/page.tsx`) in `useCallback`, React memoizes the function instance. The reference only changes if the dependency variables (like `supabase` or `router`) change, preventing infinite loops and unnecessary database queries.
