import Link from "next/link";
import { Sparkles, MessageSquare, ShieldCheck, ArrowRight, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pt-6 md:pt-12">
      {/* 1. HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center min-h-[70vh]">
        <div className="md:col-span-7 flex flex-col items-start gap-6 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-pill bg-grey-light border border-grey-border text-xs font-bold uppercase tracking-wider text-blue-accent">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            AI-Powered Personal Styling
          </div>
          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-charcoal">
            Style, <br />
            <span className="text-blue-accent italic font-light">Redefined</span> by AI.
          </h1>
          <p className="text-base sm:text-lg text-text-secondary max-w-[540px] font-sans font-medium">
            Fashion Fusion coordinates your digital wardrobe, suggests outfits tailored to your local weather, and offers 24/7 styling advice. Zero cost. Infinite ideas.
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
            <Link
              href="/signup"
              className="bg-neon-green hover:bg-charcoal text-charcoal hover:text-white px-8 py-4 rounded-pill text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-1 shadow-card hover:shadow-card-hover flex items-center gap-2 group"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/chat"
              className="bg-charcoal hover:bg-charcoal/90 text-white px-8 py-4 rounded-pill text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-1 shadow-card flex items-center gap-2"
            >
              Chat with Fuse
            </Link>
          </div>
        </div>

        {/* Hero image placeholder (Sleek minimalist fashion block) */}
        <div className="md:col-span-5 h-[350px] md:h-[500px] bg-grey-light border border-grey-border rounded-large relative overflow-hidden flex flex-col justify-between p-8 shadow-card-hover group">
          <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/10 via-transparent to-blue-accent/5 pointer-events-none" />
          <div className="flex justify-between items-start z-10">
            <span className="px-3 py-1 rounded-pill bg-white/90 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider text-charcoal">
              Autumn Collection
            </span>
            <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-pill text-xs font-bold text-charcoal">
              <Star className="w-3.5 h-3.5 fill-star-color text-star-color" />
              4.9 Rating
            </div>
          </div>
          <div className="z-10 bg-white/90 backdrop-blur-sm p-5 rounded-medium border border-grey-border">
            <span className="text-[11px] uppercase tracking-wider text-text-secondary font-bold">Trending Outfit</span>
            <h4 className="font-display font-bold text-2xl text-charcoal leading-tight mt-1 mb-2">Corporate Chic Comfort</h4>
            <p className="text-xs text-text-secondary">Tailored oversized blazer, organic cotton wide-leg pants, and premium leather loafers.</p>
          </div>
        </div>
      </section>

      {/* 2. STATS ROW */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-charcoal text-white p-8 md:p-12 rounded-large shadow-modal">
        <div className="flex flex-col items-center justify-center text-center p-4">
          <span className="font-display font-bold text-4xl lg:text-5xl text-neon-green">10k+</span>
          <span className="text-[11px] uppercase tracking-wider text-white/50 font-bold mt-2">Active Users</span>
        </div>
        <div className="flex flex-col items-center justify-center text-center p-4">
          <span className="font-display font-bold text-4xl lg:text-5xl text-neon-green">50k+</span>
          <span className="text-[11px] uppercase tracking-wider text-white/50 font-bold mt-2">Styled Outfits</span>
        </div>
        <div className="flex flex-col items-center justify-center text-center p-4">
          <span className="font-display font-bold text-4xl lg:text-5xl text-neon-green">99.8%</span>
          <span className="text-[11px] uppercase tracking-wider text-white/50 font-bold mt-2">AI Precision</span>
        </div>
        <div className="flex flex-col items-center justify-center text-center p-4">
          <span className="font-display font-bold text-4xl lg:text-5xl text-neon-green">₹0</span>
          <span className="text-[11px] uppercase tracking-wider text-white/50 font-bold mt-2">Always Free</span>
        </div>
      </section>

      {/* 3. CORE FEATURES GRID */}
      <section className="flex flex-col gap-12">
        <div className="text-center max-w-[600px] mx-auto flex flex-col gap-4">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-charcoal">
            AI Styling, Made Simple.
          </h2>
          <p className="text-sm text-text-secondary font-medium">
            No more morning wardrobe dilemmas. Get customized outfit recommendations instantly using advanced AI models.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1: AI Outfit Generator */}
          <div className="bg-white border border-grey-border p-8 rounded-large shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col gap-6 group">
            <div className="w-12 h-12 rounded-medium bg-blue-accent/10 flex items-center justify-center text-blue-accent group-hover:bg-blue-accent group-hover:text-white transition-colors duration-300">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-2xl text-charcoal">Outfit Generator</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Inputs like occasion, temperature, weather, and mood feed into our custom generator. Get curated item recipes and color palettes.
              </p>
            </div>
            <Link href="/dashboard/generate" className="text-xs font-bold uppercase tracking-wider text-blue-accent inline-flex items-center gap-1 mt-auto hover:text-charcoal transition-colors">
              Try Generator <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Feature 2: Chat Stylist */}
          <div className="bg-white border border-grey-border p-8 rounded-large shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col gap-6 group">
            <div className="w-12 h-12 rounded-medium bg-neon-green/10 flex items-center justify-center text-charcoal group-hover:bg-neon-green transition-colors duration-300">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-2xl text-charcoal">AI Chat Stylist</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Meet Fuse, your private styling consultant. Ask advice on color matching, style rules, or interview outfit requirements 24/7.
              </p>
            </div>
            <Link href="/chat" className="text-xs font-bold uppercase tracking-wider text-blue-accent inline-flex items-center gap-1 mt-auto hover:text-charcoal transition-colors">
              Consult Fuse <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Feature 3: Rate My Outfit */}
          <div className="bg-white border border-grey-border p-8 rounded-large shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col gap-6 group">
            <div className="w-12 h-12 rounded-medium bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-colors duration-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-2xl text-charcoal">Rate My Outfit</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Upload a photo of your look. Get objective computer-vision styling ratings, detailed positive callouts, and actionable growth tips.
              </p>
            </div>
            <Link href="/rate" className="text-xs font-bold uppercase tracking-wider text-blue-accent inline-flex items-center gap-1 mt-auto hover:text-charcoal transition-colors">
              Analyze Outfit <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="bg-grey-light p-12 md:p-16 rounded-large border border-grey-border flex flex-col gap-12">
        <div className="text-center max-w-[500px] mx-auto flex flex-col gap-4">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-charcoal">How it works</h2>
          <p className="text-sm text-text-secondary font-medium">Digitalize and coordinate your wardrobe in three simple steps.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="flex flex-col gap-4 relative z-10">
            <div className="font-display font-black text-6xl text-blue-accent/20">01</div>
            <h4 className="font-sans font-bold text-lg text-charcoal">Create Your Wardrobe</h4>
            <p className="text-sm text-text-secondary">Upload images or catalog your tops, bottoms, outerwear, shoes, and accessories in the wardrobe manager.</p>
          </div>
          <div className="flex flex-col gap-4 relative z-10">
            <div className="font-display font-black text-6xl text-blue-accent/20">02</div>
            <h4 className="font-sans font-bold text-lg text-charcoal">Get AI Suggestions</h4>
            <p className="text-sm text-text-secondary">Combine your own clothes or generate inspirational combinations tailored to your occasion, local weather, and mood.</p>
          </div>
          <div className="flex flex-col gap-4 relative z-10">
            <div className="font-display font-black text-6xl text-blue-accent/20">03</div>
            <h4 className="font-sans font-bold text-lg text-charcoal">Dress with Confidence</h4>
            <p className="text-sm text-text-secondary">Rate your outfits before leaving the house or save them directly onto your weekly styling calendar planner.</p>
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="bg-charcoal text-white rounded-large p-12 md:p-16 text-center flex flex-col items-center gap-6 shadow-modal">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-white max-w-[600px] leading-tight">
          Ready to Elevate Your Everyday Style?
        </h2>
        <p className="text-white/70 max-w-[480px] text-sm md:text-base font-medium">
          Create your free account today and discover how AI can transform your personal styling routines.
        </p>
        <Link
          href="/signup"
          className="bg-neon-green hover:bg-white text-charcoal px-8 py-4 rounded-pill text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 mt-4"
        >
          Sign Up Free
        </Link>
      </section>
    </div>
  );
}
