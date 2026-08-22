import React from 'react';
import { Product } from '../types';
import { X, Heart, ShoppingBag, Trash2, ArrowRight, Flame } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: 'S' | 'M' | 'L' | 'XL' | 'XXL') => void;
  onOpenComboBuilder: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onOpenComboBuilder,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />

      <div 
        className="relative w-full max-w-md bg-white text-neutral-900 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-250"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            <h2 className="font-display font-black text-base sm:text-lg uppercase tracking-tight">
              YOUR WISHLIST ({wishlistProducts.length})
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white rounded transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Combo Promo Pill */}
        <div 
          onClick={() => {
            onClose();
            onOpenComboBuilder();
          }}
          className="bg-amber-400 p-2.5 text-black text-xs font-black flex items-center justify-between cursor-pointer hover:bg-yellow-300 transition-colors"
        >
          <span className="flex items-center gap-1">
            <Flame className="w-4 h-4 fill-black" /> Any 2 Tees for ₹999
          </span>
          <span className="underline">BUILD COMBO →</span>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Heart className="w-12 h-12 text-neutral-300 mx-auto" />
              <div className="font-display font-bold text-neutral-800 text-base">
                YOUR WISHLIST IS EMPTY
              </div>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                Explore our 180 GSM heavyweight oversized streetwear collection and save your favorite drops.
              </p>
            </div>
          ) : (
            wishlistProducts.map((p) => (
              <div
                key={p.id}
                className="flex gap-3 bg-neutral-50 p-3 rounded-lg border border-neutral-200"
              >
                <div className="w-18 h-22 rounded bg-neutral-200 overflow-hidden shrink-0">
                  <img
                    src={p.images.front}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <h4 className="font-bold text-xs text-neutral-900 line-clamp-1 uppercase">
                        {p.name}
                      </h4>
                      <div className="text-[11px] text-neutral-500">
                        180 GSM • {p.color}
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveFromWishlist(p.id)}
                      className="text-neutral-400 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="text-xs font-black text-neutral-900">
                      ₹{p.price}{' '}
                      <span className="text-[10px] text-neutral-400 line-through font-normal">
                        ₹{p.mrp}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        onAddToCart(p, 'L');
                        onRemoveFromWishlist(p.id);
                      }}
                      className="bg-black text-white hover:bg-neutral-800 text-[11px] font-bold px-3 py-1.5 rounded flex items-center gap-1 uppercase"
                    >
                      <ShoppingBag className="w-3 h-3" /> ADD TO BAG
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
