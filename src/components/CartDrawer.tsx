import React, { useState } from 'react';
import { CartItem, Product } from '../types';
import { 
  X, ShoppingBag, Trash2, Plus, Minus, Flame, ArrowRight, Truck, 
  RotateCcw, Sparkles, Check, Tag 
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onOpenCheckout: (appliedCoupon: string, couponDiscount: number) => void;
  onOpenComboBuilder: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
  onOpenComboBuilder,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  // Calculate total t-shirt quantity
  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  // Calculate raw subtotal (each item at ₹599)
  const rawSubtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Calculate Combo Pairs (Every 2 tees get discounted to ₹999, saving ₹199 per pair)
  const comboPairs = Math.floor(totalItemCount / 2);
  const remainderTees = totalItemCount % 2;
  const comboDiscount = comboPairs * 199; // (599*2 - 999 = 1198 - 999 = 199)

  const isEligibleForComboNext = remainderTees === 1;

  // Calculate Subtotal after combo
  const subtotalAfterCombo = rawSubtotal - comboDiscount;

  // Calculate coupon discount
  let finalCouponDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.code === 'FIRST50') {
      finalCouponDiscount = 50;
    } else if (appliedCoupon.code === 'STREET10') {
      finalCouponDiscount = Math.round(subtotalAfterCombo * 0.1);
    }
  }

  const finalTotal = Math.max(0, subtotalAfterCombo - finalCouponDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();

    if (code === 'FIRST50') {
      setAppliedCoupon({ code: 'FIRST50', discount: 50 });
      setCouponCode('');
    } else if (code === 'STREET10') {
      setAppliedCoupon({ code: 'STREET10', discount: Math.round(subtotalAfterCombo * 0.1) });
      setCouponCode('');
    } else if (code === 'FREESHIP') {
      setAppliedCoupon({ code: 'FREESHIP', discount: 0 });
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon code. Try "FIRST50" or "STREET10".');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      
      {/* Backdrop click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Slide Drawer Content */}
      <div 
        className="relative w-full max-w-md bg-white text-neutral-900 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-250"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-black text-white flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-display font-black text-base sm:text-lg uppercase tracking-tight">
              YOUR BAG ({totalItemCount})
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white rounded transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* COMBO PROGRESS / NOTIFICATION BAR */}
        {totalItemCount > 0 && (
          <div className="bg-amber-50 border-b border-amber-200 p-3 text-xs">
            {comboPairs > 0 && remainderTees === 0 ? (
              <div className="flex items-center justify-between text-amber-950 font-bold">
                <div className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-600 fill-amber-500" />
                  <span>
                    🎉 <strong>BUY 2 @ ₹999 APPLIED!</strong> Saved ₹{comboDiscount}!
                  </span>
                </div>
                <span className="bg-amber-400 text-black text-[10px] font-black px-1.5 py-0.5 rounded">
                  MAX SAVINGS
                </span>
              </div>
            ) : isEligibleForComboNext ? (
              <div 
                onClick={() => {
                  onClose();
                  onOpenComboBuilder();
                }}
                className="cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5 text-amber-950 font-bold">
                  <Flame className="w-4 h-4 text-amber-600 fill-amber-500 animate-bounce" />
                  <span>
                    Add 1 more tee to get both @ <strong>₹999</strong> (Save ₹199)!
                  </span>
                </div>
                <span className="bg-black text-amber-400 text-[10px] font-black px-2 py-1 rounded group-hover:bg-neutral-800 uppercase">
                  + ADD TEE →
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between text-neutral-700 font-semibold">
                <span>🔥 Add any 2 oversized tees for ₹999 combo price.</span>
              </div>
            )}
          </div>
        )}

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto text-neutral-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="font-display font-extrabold text-lg text-neutral-800 uppercase">
                  YOUR BAG IS EMPTY
                </p>
                <p className="text-xs text-neutral-500">
                  Grab 2 of our 180 GSM Heavyweight Oversized Tees for just ₹999!
                </p>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onOpenComboBuilder();
                }}
                className="bg-black text-amber-400 font-extrabold text-xs px-6 py-3 rounded-md uppercase tracking-wider hover:bg-neutral-800 transition-colors inline-flex items-center gap-2"
              >
                <Flame className="w-4 h-4 fill-amber-400" />
                <span>BUILD 2-TEE COMBO @ ₹999</span>
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 bg-neutral-50 p-3 rounded-lg border border-neutral-200"
              >
                {/* Product Thumbnail */}
                <div className="w-20 h-24 rounded bg-neutral-200 overflow-hidden shrink-0 relative">
                  <img
                    src={item.product.images.front}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-black/80 text-white text-[8px] font-black text-center py-0.2 uppercase">
                    180 GSM
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-xs text-neutral-900 line-clamp-1 uppercase tracking-tight">
                        {item.product.name}
                      </h4>
                      <div className="flex items-center gap-2 text-[11px] text-neutral-600 mt-0.5">
                        <span className="font-extrabold text-black bg-neutral-200 px-1.5 py-0.2 rounded">
                          Size: {item.size}
                        </span>
                        <span>•</span>
                        <span>{item.product.color}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-neutral-400 hover:text-red-600 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Pricing and Quantity */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-neutral-300 rounded bg-white">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 text-neutral-600 hover:text-black"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-neutral-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 text-neutral-600 hover:text-black"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-black text-neutral-900 font-display">
                        ₹{item.product.price * item.quantity}
                      </div>
                      <div className="text-[10px] text-neutral-400 line-through">
                        ₹{item.product.mrp * item.quantity}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with Calculations & Checkout */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 bg-neutral-50 border-t border-neutral-200 space-y-4">
            
            {/* Coupon Code Section */}
            <div className="space-y-1.5">
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-2 rounded text-xs">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Coupon <strong>{appliedCoupon.code}</strong> Applied!</span>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-neutral-500 hover:text-neutral-900 font-bold underline text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Enter Coupon (e.g. FIRST50)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      className="w-full bg-white border border-neutral-300 px-3 py-2 rounded text-xs uppercase font-bold focus:outline-none focus:border-black"
                    />
                    <Tag className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-2.5" />
                  </div>
                  <button
                    type="submit"
                    className="bg-neutral-900 hover:bg-black text-white px-4 py-2 rounded text-xs font-bold uppercase"
                  >
                    APPLY
                  </button>
                </form>
              )}

              {couponError && (
                <p className="text-[11px] text-red-600 font-semibold">{couponError}</p>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-1.5 text-xs border-t border-neutral-200 pt-3">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal ({totalItemCount} items)</span>
                <span className="font-semibold text-neutral-900">₹{rawSubtotal}</span>
              </div>

              {comboDiscount > 0 && (
                <div className="flex justify-between text-amber-700 font-extrabold">
                  <span className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                    Buy 2 @ ₹999 Combo Savings
                  </span>
                  <span>-₹{comboDiscount}</span>
                </div>
              )}

              {finalCouponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-extrabold">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>-₹{finalCouponDiscount}</span>
                </div>
              )}

              <div className="flex justify-between text-neutral-600">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-neutral-700" /> Shipping & COD Fee
                </span>
                <span className="text-emerald-700 font-bold uppercase">FREE</span>
              </div>

              <div className="flex justify-between text-sm font-black text-neutral-900 border-t border-neutral-300 pt-2 font-display">
                <span className="uppercase">TOTAL PAYABLE:</span>
                <span className="text-base font-extrabold">₹{finalTotal}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={() => {
                onClose();
                onOpenCheckout(
                  appliedCoupon ? appliedCoupon.code : '',
                  finalCouponDiscount
                );
              }}
              className="w-full bg-black hover:bg-neutral-800 text-white py-3.5 rounded-md font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-98"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Bottom Trust Indicators */}
            <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-neutral-500">
              <span className="flex items-center gap-1">
                <Truck className="w-3 h-3 text-neutral-700" /> COD AVAILABLE
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <RotateCcw className="w-3 h-3 text-neutral-700" /> 7 DAYS EASY RETURNS
              </span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
