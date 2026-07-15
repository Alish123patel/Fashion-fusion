"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Sparkles, Mail, Lock, User, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const supabase = createClient();
  
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) {
      setErrorMsg("Please fill in all fields.");
      return;
    }
    if (username.length < 2) {
      setErrorMsg("Username must be at least 2 characters.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: username,
        },
        emailRedirectTo: `${window.location.origin}/api/auth/callback?next=/onboarding`,
      },
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    setErrorMsg("");
    
    const redirectTo = `${window.location.origin}/api/auth/callback?next=/onboarding`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
      },
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="w-full max-w-[440px] bg-white border border-grey-border rounded-large shadow-modal p-8 md:p-10 text-center flex flex-col items-center gap-6 animate-fade-up">
        <div className="w-16 h-16 rounded-full bg-green-score/10 flex items-center justify-center text-green-score">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-display font-bold text-3xl text-charcoal">Check Your Inbox</h1>
          <p className="text-sm text-text-secondary leading-relaxed font-sans font-medium px-4">
            We sent a verification link to <span className="text-charcoal font-semibold">{email}</span>. Click the link to activate your styling dashboard.
          </p>
        </div>
        <Link
          href="/login"
          className="bg-charcoal hover:bg-charcoal/90 text-white rounded-pill px-8 py-3.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 mt-2 w-full"
        >
          Proceed to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[440px] bg-white border border-grey-border rounded-large shadow-modal p-8 md:p-10 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col items-center gap-4 text-center mb-8">
        <Link href="/" className="w-12 h-12 rounded-full bg-charcoal flex items-center justify-center text-neon-green">
          <Sparkles className="w-6 h-6 fill-current" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-3xl text-charcoal">Create Account</h1>
          <p className="text-sm text-text-secondary mt-1 font-medium">Digitalize and style your wardrobe with AI.</p>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleEmailSignup} className="flex flex-col gap-5">
        {/* Username Field */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="username">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              id="username"
              type="text"
              placeholder="Alex Smith"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              className="w-full bg-grey-light border border-transparent rounded-inputs py-3 pl-11 pr-4 text-sm font-sans focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal placeholder-text-muted"
            />
          </div>
        </div>

        {/* Email Field */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="email">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full bg-grey-light border border-transparent rounded-inputs py-3 pl-11 pr-4 text-sm font-sans focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal placeholder-text-muted"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider font-bold text-charcoal" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full bg-grey-light border border-transparent rounded-inputs py-3 pl-11 pr-4 text-sm font-sans focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal placeholder-text-muted"
            />
          </div>
        </div>

        {/* Error message */}
        {errorMsg && (
          <div className="flex items-center gap-2 text-red-score text-xs font-semibold p-3 bg-red-score/10 rounded-inputs border border-red-score/25">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-charcoal hover:bg-charcoal/90 disabled:bg-charcoal/50 text-white rounded-pill py-3 text-sm font-semibold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 group mt-2"
        >
          {loading ? "Creating Account..." : "Create Account"}
          {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center my-6">
        <div className="flex-grow border-t border-grey-border" />
        <span className="text-[11px] uppercase tracking-wider text-text-muted font-bold px-4">or</span>
        <div className="flex-grow border-t border-grey-border" />
      </div>

      {/* Google Sign In */}
      <button
        onClick={handleGoogleSignup}
        disabled={loading}
        className="w-full bg-white hover:bg-grey-light border border-grey-border text-charcoal rounded-pill py-3 text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-3"
      >
        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.53-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-8.79z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.08 1.16-3.13 0-5.78-2.11-6.73-4.96H1.21v3.15C3.18 21.88 7.39 24 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.27 14.24A7.16 7.16 0 0 1 4.88 12c0-.79.13-1.57.39-2.24V6.61H1.21A11.94 11.94 0 0 0 0 12c0 1.92.45 3.74 1.21 5.39l4.06-3.15z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.39 0 3.18 2.12 1.21 5.39l4.06 3.15c.95-2.85 3.6-4.96 6.73-4.96z"
          />
        </svg>
        Sign up with Google
      </button>

      {/* Link to Login */}
      <p className="text-center text-xs text-text-secondary mt-8 font-semibold">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-accent hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
