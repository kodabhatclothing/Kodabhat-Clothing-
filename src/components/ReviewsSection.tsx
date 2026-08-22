import React from 'react';
import { PRODUCT_REVIEWS } from '../data/products';
import { Star, ShieldCheck, CheckCircle2, ThumbsUp, MessageSquare } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="w-full py-12 sm:py-16 bg-[#F7F7F7] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and Rating Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          
          {/* Left Rating Overview */}
          <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-neutral-200 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="bg-amber-400 text-black text-[10px] font-black px-2 py-0.5 rounded uppercase">
                VERIFIED INDIAN BUYERS
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display font-black text-4xl sm:text-5xl text-neutral-900">
                4.9
              </span>
              <div>
                <div className="flex text-amber-500">
                  {'★★★★★'.split('').map((s, i) => (
                    <span key={i} className="text-lg">★</span>
                  ))}
                </div>
                <div className="text-xs text-neutral-500 font-semibold">
                  Based on 650+ Verified Reviews
                </div>
              </div>
            </div>

            {/* Fit Feedback Bars */}
            <div className="pt-2 border-t border-neutral-100 space-y-1.5 text-xs">
              <div className="flex justify-between text-neutral-600 font-medium">
                <span>True Oversized Streetwear Fit</span>
                <span className="font-bold text-neutral-900">96%</span>
              </div>
              <div className="w-full bg-neutral-100 rounded-full h-1.5">
                <div className="bg-black h-1.5 rounded-full w-[96%]" />
              </div>

              <div className="flex justify-between text-neutral-600 font-medium pt-1">
                <span>Heavyweight 180 GSM Density</span>
                <span className="font-bold text-neutral-900">98%</span>
              </div>
              <div className="w-full bg-neutral-100 rounded-full h-1.5">
                <div className="bg-amber-400 h-1.5 rounded-full w-[98%]" />
              </div>
            </div>
          </div>

          {/* Right Heading */}
          <div className="lg:col-span-8 space-y-2">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-neutral-500 uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% AUTHENTIC TESTIMONIALS</span>
            </div>
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-neutral-900 uppercase tracking-tight">
              WHAT OUR STREETWEAR COMMUNITY SAYS
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 font-medium max-w-xl">
              Hear directly from thousands of streetwear enthusiasts across Mumbai, Delhi, Bengaluru, and Pune who wear our 180 GSM heavyweight oversized tees daily.
            </p>
          </div>

        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PRODUCT_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-5 rounded-xl border border-neutral-200 flex flex-col justify-between shadow-xs space-y-3 hover:border-neutral-400 transition-colors"
            >
              <div className="space-y-2">
                {/* Stars and date */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500 text-sm">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <span className="text-[10px] text-neutral-400 font-semibold">{rev.date}</span>
                </div>

                {/* Title & Comment */}
                <h4 className="font-bold text-xs sm:text-sm text-neutral-900 uppercase tracking-tight">
                  &quot;{rev.title}&quot;
                </h4>
                <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              {/* Author & Fit Tag */}
              <div className="pt-3 border-t border-neutral-100 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-neutral-900 flex items-center gap-1">
                    <span>{rev.author}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="text-[11px] text-neutral-400">{rev.city}</span>
                </div>
                <div className="text-[10px] text-neutral-500 font-semibold">
                  Purchased: <strong>{rev.sizeBought}</strong> • <span className="text-emerald-700 font-bold">{rev.fitFeedback}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
