import React from 'react';
import { Flame, ShoppingBag } from 'lucide-react';

interface StickyMobileBottomBarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenComboBuilder: () => void;
}

export const StickyMobileBottomBar: React.FC<StickyMobileBottomBarProps> = ({
  cartCount,
  onOpenCart,
  onOpenComboBuilder,
}) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-30 bg-black/95 backdrop-blur-md border-t border-neutral-800 p-2.5 sm:hidden shadow-2xl flex items-center justify-between gap-2.5">
      {/* Promo Text */}
      <div 
        onClick={onOpenComboBuilder}
        className="flex-1 flex items-center gap-2 cursor-pointer bg-white/10 p-2 rounded border border-white/10"
      >
        <Flame className="w-5 h-5 text-amber-400 fill-amber-400 shrink-0 animate-pulse" />
        <div className="min-w-0">
          <div className="text-[11px] font-black text-amber-400 tracking-tight leading-tight">
            BUY 2 @ ₹999 OFFER
          </div>
          <div className="text-[9px] text-neutral-300 truncate">
            180 GSM Tees • Mix Any 2
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onOpenComboBuilder}
        className="bg-amber-400 hover:bg-yellow-300 text-black px-4 py-2.5 rounded font-extrabold text-xs uppercase tracking-wider whitespace-nowrap shadow-md"
      >
        BUILD COMBO
      </button>

      {/* Cart Quick Icon */}
      {cartCount > 0 && (
        <button
          onClick={onOpenCart}
          className="relative bg-white text-black p-2.5 rounded font-bold"
          aria-label="View bag"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        </button>
      )}
    </div>
  );
};
