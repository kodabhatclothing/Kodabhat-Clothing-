import React from 'react';
import { ArrowRight, CheckCircle2, Flame, Sparkles, ShieldCheck, Truck } from 'lucide-react';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreCollection: () => void;
  onOpenComboOffer: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNow,
  onExploreCollection,
  onOpenComboOffer,
}) => {
  return (
    <section id="hero" className="relative w-full bg-[#080808] text-white overflow-hidden">
      {/* Background Graphic & Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-10 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] grid grid-cols-1 lg:grid-cols-12 items-center relative z-20 px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        {/* Left Content Area */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-6 pt-4 lg:pt-0">
          
          {/* Eyebrow & Live Offer Badge */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="bg-white/10 text-neutral-200 border border-white/20 text-xs sm:text-sm font-black px-3 py-1 uppercase tracking-widest rounded-xs">
              NEW DROP
            </span>

            {/* Special Highlight Offer Badge */}
            <div
              onClick={onOpenComboOffer}
              className="bg-amber-400 text-black font-extrabold text-xs sm:text-sm px-3.5 py-1 rounded-xs flex items-center gap-1.5 shadow-lg shadow-amber-400/20 cursor-pointer hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95"
            >
              <Flame className="w-4 h-4 fill-black animate-bounce" />
              <span>BUY 2 @ ₹999</span>
              <span className="text-[10px] bg-black text-amber-400 px-1 py-0.2 rounded font-black ml-1">
                LIMITED
              </span>
            </div>
          </div>

          {/* Main Hero Headline */}
          <div className="space-y-1">
            <div className="font-impact text-4xl xs:text-5xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight text-white uppercase leading-[0.92]">
              180 GSM
            </div>
            <div className="font-display font-black text-3xl xs:text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-neutral-100 uppercase leading-[0.95]">
              OVERSIZED
            </div>
            <div className="font-display font-black text-3xl xs:text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-amber-400 uppercase leading-[0.95]">
              T-SHIRTS
            </div>
          </div>

          {/* Supporting Text */}
          <p className="text-neutral-300 text-base sm:text-lg lg:text-xl font-normal max-w-xl leading-relaxed">
            Premium heavyweight feel. Built for comfort. Made to stand out on the streets.
          </p>

          {/* Feature Badges */}
          <div className="grid grid-cols-1 xs:grid-cols-3 gap-2.5 pt-1 max-w-lg">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-200 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>180 GSM FABRIC</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-200 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>OVERSIZED FIT</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-200 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>PREMIUM FINISH</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3.5 pt-2">
            <button
              id="hero-shop-now-btn"
              onClick={onShopNow}
              className="bg-white hover:bg-neutral-100 text-black px-7 py-4 rounded-md font-extrabold text-sm sm:text-base tracking-wider uppercase flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 shadow-xl shadow-white/10 active:translate-y-0"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              id="hero-explore-collection-btn"
              onClick={onExploreCollection}
              className="border-2 border-neutral-600 hover:border-white text-white hover:bg-white/10 px-6 py-3.5 rounded-md font-extrabold text-sm sm:text-base tracking-wider uppercase transition-all flex items-center justify-center gap-2"
            >
              EXPLORE COLLECTION
            </button>
          </div>

          {/* Trust Highlights below CTAs */}
          <div className="flex items-center gap-4 text-xs font-semibold text-neutral-400 pt-2">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-neutral-300" />
              🚚 COD Available Across India
            </span>
            <span className="text-neutral-700">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-neutral-300" />
              🔄 7-Day Easy Returns
            </span>
          </div>
        </div>

        {/* Right Model & Showcase Visual */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md lg:max-w-none">
            {/* Background Framing */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-amber-500/20 to-neutral-700/20 rounded-2xl blur-lg" />
            
            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl aspect-[4/5] sm:aspect-[3/4]">
              {/* Editorial Model Image */}
              <img
                src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=85"
                alt="Indian Streetwear Model wearing 180 GSM Black Oversized T-Shirt"
                className="w-full h-full object-cover object-center filter contrast-105"
                referrerPolicy="no-referrer"
              />

              {/* Gradient overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Floating Quality Tag */}
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/20 text-white px-3 py-1.5 rounded-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <div className="text-[11px] font-bold tracking-widest uppercase">
                  HEAVYWEIGHT 180 GSM
                </div>
              </div>

              {/* Floating Combo Card overlay */}
              <div 
                onClick={onOpenComboOffer}
                className="absolute bottom-4 left-4 right-4 bg-black/90 backdrop-blur-md border border-amber-400/60 p-3.5 rounded-lg text-white cursor-pointer hover:border-amber-400 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-amber-400 text-black font-black text-xs rounded flex items-center justify-center">
                      2x
                    </div>
                    <div>
                      <div className="text-xs font-bold text-neutral-300 uppercase">COMBO SPECIAL</div>
                      <div className="text-sm font-black text-amber-400">BUY 2 TEES @ ₹999</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-neutral-400 line-through">MRP ₹1,998</div>
                    <div className="text-xs font-black bg-red-600 text-white px-2 py-0.5 rounded">
                      SAVE 50%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
