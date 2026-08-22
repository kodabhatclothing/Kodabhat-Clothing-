import React from 'react';
import { Flame, Truck, RotateCcw, ArrowRight, Sparkles, Check } from 'lucide-react';

interface ComboOfferBannerProps {
  onOpenComboBuilder: () => void;
}

export const ComboOfferBanner: React.FC<ComboOfferBannerProps> = ({ onOpenComboBuilder }) => {
  return (
    <section className="w-full bg-[#050505] text-white py-12 sm:py-16 lg:py-20 relative overflow-hidden border-y border-neutral-800">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-neutral-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left / Center Info */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-6 text-center lg:text-left">
            
            {/* Top Offer Pill */}
            <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/40 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
              <span>SPECIAL STREETWEAR COMBO DROP</span>
            </div>

            {/* Huge Headline with ₹999 Prominence */}
            <div>
              <div className="flex items-center justify-center lg:justify-start gap-3 flex-wrap">
                <span className="font-impact text-5xl xs:text-6xl sm:text-7xl lg:text-8xl tracking-tight text-white uppercase">
                  BUY 2 @
                </span>
                <span className="font-impact text-6xl xs:text-7xl sm:text-8xl lg:text-9xl tracking-tight text-amber-400 uppercase drop-shadow-[0_0_25px_rgba(251,191,36,0.35)]">
                  ₹999
                </span>
              </div>

              <div className="font-display font-bold text-lg sm:text-2xl text-neutral-200 uppercase tracking-tight mt-1">
                180 GSM Premium Oversized T-Shirts
              </div>
            </div>

            {/* Sub-points */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-sm sm:text-base font-semibold text-neutral-300 pt-1">
              <span className="flex items-center gap-1.5 text-amber-300 font-bold">
                <Check className="w-4 h-4 text-amber-400" /> Mix Any 2 Designs & Sizes
              </span>
              <span className="text-neutral-600 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 text-neutral-300">
                Single T-Shirt ₹599
              </span>
              <span className="text-neutral-600 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                Save More When You Buy 2
              </span>
            </div>

            {/* CTA & Trust badges */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="combo-banner-shop-btn"
                onClick={onOpenComboBuilder}
                className="w-full sm:w-auto bg-amber-400 hover:bg-yellow-300 text-black font-extrabold text-sm sm:text-base px-8 py-4 rounded-md uppercase tracking-wider flex items-center justify-center gap-3 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-amber-400/20 cursor-pointer"
              >
                <span>SHOP COMBO NOW</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 text-xs font-bold text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-amber-400" />
                  COD AVAILABLE
                </span>
                <span className="text-neutral-700">•</span>
                <span className="flex items-center gap-1.5">
                  <RotateCcw className="w-4 h-4 text-amber-400" />
                  7 DAYS EASY RETURNS
                </span>
              </div>
            </div>

          </div>

          {/* Right Visual Representation of 2 Paired Tees */}
          <div className="lg:col-span-4 flex justify-center">
            <div 
              onClick={onOpenComboBuilder}
              className="relative w-full max-w-sm bg-neutral-900/90 border border-neutral-700 p-4 sm:p-5 rounded-xl hover:border-amber-400 transition-all cursor-pointer group"
            >
              <div className="text-center pb-3 border-b border-neutral-800">
                <span className="text-[10px] text-amber-400 font-black uppercase tracking-widest">
                  POPULAR PAIRING
                </span>
                <div className="text-sm font-bold text-white uppercase">2x 180 GSM Streetwear Tees</div>
              </div>

              {/* 2-Tee Stacked Visual */}
              <div className="grid grid-cols-2 gap-2 my-4">
                <div className="relative rounded overflow-hidden aspect-[3/4] bg-neutral-800 border border-neutral-700">
                  <img
                    src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80"
                    alt="Black Tee"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-1 left-1 bg-black/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    TEE #1
                  </div>
                </div>

                <div className="relative rounded overflow-hidden aspect-[3/4] bg-neutral-800 border border-neutral-700">
                  <img
                    src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80"
                    alt="Graphic Tee"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-1 left-1 bg-black/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    TEE #2
                  </div>
                </div>
              </div>

              {/* Price Calculation Box */}
              <div className="bg-black/90 p-3 rounded border border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-neutral-400 line-through text-[11px]">Individual: ₹1,198</span>
                  <div className="font-extrabold text-amber-400 text-sm">COMBO PRICE: ₹999</div>
                </div>
                <div className="bg-emerald-700 text-white font-extrabold text-[10px] px-2 py-1 rounded uppercase">
                  SAVE ₹199
                </div>
              </div>

              <div className="mt-3 text-center text-[11px] text-neutral-400 group-hover:text-amber-300 font-bold uppercase flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> Click to Pick Your 2 Tees
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
