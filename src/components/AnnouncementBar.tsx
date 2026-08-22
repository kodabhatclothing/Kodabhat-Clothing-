import React from 'react';
import { Flame, Truck, RotateCcw, Sparkles } from 'lucide-react';

interface AnnouncementBarProps {
  onOpenComboBuilder: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onOpenComboBuilder }) => {
  return (
    <div className="bg-[#050505] text-white border-b border-neutral-800 text-[11px] sm:text-xs font-semibold py-2.5 px-3 select-none relative z-40 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left perk tag for desktop */}
        <div className="hidden lg:flex items-center gap-4 text-neutral-400">
          <span className="flex items-center gap-1.5 text-neutral-300">
            <Truck className="w-3.5 h-3.5 text-yellow-400" />
            FREE SHIPPING ACROSS INDIA
          </span>
          <span className="text-neutral-700">•</span>
          <span className="flex items-center gap-1.5 text-neutral-300">
            <RotateCcw className="w-3.5 h-3.5 text-yellow-400" />
            7-DAY EASY EXCHANGES
          </span>
        </div>

        {/* Center Main Offer Text with Gold/Yellow Highlights */}
        <div 
          onClick={onOpenComboBuilder}
          className="mx-auto flex items-center justify-center gap-2 cursor-pointer group transition-transform active:scale-98"
        >
          <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
          <span className="tracking-wider uppercase font-bold text-neutral-100 flex items-center gap-1.5 flex-wrap justify-center">
            BUY 2 PREMIUM 180 GSM OVERSIZED T-SHIRTS @ <span className="text-amber-400 font-extrabold underline decoration-amber-400 underline-offset-2">₹999</span>
            <span className="text-neutral-500 font-normal">|</span>
            <span className="text-neutral-200">COD AVAILABLE</span>
            <span className="text-neutral-500 font-normal">|</span>
            <span className="text-neutral-200">7 DAY EASY RETURNS</span>
          </span>
          <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse hidden sm:inline" />
          <span className="hidden md:inline-block text-[10px] bg-amber-400 text-black font-extrabold px-1.5 py-0.5 rounded tracking-wide ml-1 group-hover:bg-yellow-300 transition-colors">
            GRAB OFFER →
          </span>
        </div>

        {/* Right badge */}
        <div className="hidden lg:flex items-center gap-2 text-neutral-400">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-amber-300 font-bold uppercase tracking-widest text-[10px]">
            100% COMBED COTTON
          </span>
        </div>
      </div>
    </div>
  );
};
