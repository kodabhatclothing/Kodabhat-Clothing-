import React, { useState } from 'react';
import { Product } from '../types';
import { Flame, X, Check, ShoppingBag, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface ComboBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddComboToCart: (
    item1: { product: Product; size: 'S' | 'M' | 'L' | 'XL' | 'XXL' },
    item2: { product: Product; size: 'S' | 'M' | 'L' | 'XL' | 'XXL' }
  ) => void;
  onOpenSizeGuide: () => void;
}

export const ComboBuilderModal: React.FC<ComboBuilderModalProps> = ({
  isOpen,
  onClose,
  products,
  onAddComboToCart,
  onOpenSizeGuide,
}) => {
  const [tee1Product, setTee1Product] = useState<Product>(products[0] || products[0]);
  const [tee1Size, setTee1Size] = useState<'S' | 'M' | 'L' | 'XL' | 'XXL'>('L');

  const [tee2Product, setTee2Product] = useState<Product>(products[1] || products[0]);
  const [tee2Size, setTee2Size] = useState<'S' | 'M' | 'L' | 'XL' | 'XXL'>('L');

  const [activeStep, setActiveStep] = useState<1 | 2>(1);

  if (!isOpen) return null;

  const handleAddCombo = () => {
    onAddComboToCart(
      { product: tee1Product, size: tee1Size },
      { product: tee2Product, size: tee2Size }
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-white text-neutral-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar with Promo Highlight */}
        <div className="p-4 sm:p-5 bg-[#050505] text-white flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-400 text-black font-black text-xs rounded flex items-center justify-center shrink-0">
              <Flame className="w-6 h-6 fill-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-black text-lg sm:text-xl uppercase tracking-tight text-white">
                  🔥 BUILD YOUR 2-TEE COMBO @ ₹999
                </h3>
                <span className="bg-amber-400 text-black text-[10px] font-black px-1.5 py-0.5 rounded uppercase">
                  BEST VALUE
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-medium">
                Mix & Match Any 2 Premium 180 GSM Oversized Tees (Single Price ₹599)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-md transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Combo Live Summary Bar */}
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black ${activeStep === 1 ? 'bg-black text-white' : 'bg-emerald-600 text-white'}`}>
                1
              </span>
              <span className="font-bold text-neutral-800">
                Tee #1: <strong className="text-black">{tee1Product.name.slice(0, 22)}...</strong> ({tee1Size})
              </span>
            </div>
            <span className="text-neutral-400">•</span>
            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black ${activeStep === 2 ? 'bg-black text-white' : 'bg-neutral-300 text-neutral-800'}`}>
                2
              </span>
              <span className="font-bold text-neutral-800">
                Tee #2: <strong className="text-black">{tee2Product.name.slice(0, 22)}...</strong> ({tee2Size})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="line-through text-neutral-400 font-semibold">Regular: ₹1,198</span>
            <span className="font-black text-base text-neutral-900">COMBO: ₹999</span>
            <span className="bg-emerald-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded uppercase">
              Save ₹199
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Step Selector Tabs */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <button
              onClick={() => setActiveStep(1)}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                activeStep === 1
                  ? 'border-black bg-neutral-50 shadow-xs'
                  : 'border-neutral-200 hover:border-neutral-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-black text-neutral-500 uppercase tracking-wider">
                  FIRST T-SHIRT (STEP 1)
                </span>
                <span className="text-xs font-black text-black">Size: {tee1Size}</span>
              </div>
              <div className="font-bold text-xs sm:text-sm text-neutral-900 truncate">
                {tee1Product.name}
              </div>
            </button>

            <button
              onClick={() => setActiveStep(2)}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                activeStep === 2
                  ? 'border-black bg-neutral-50 shadow-xs'
                  : 'border-neutral-200 hover:border-neutral-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-black text-neutral-500 uppercase tracking-wider">
                  SECOND T-SHIRT (STEP 2)
                </span>
                <span className="text-xs font-black text-black">Size: {tee2Size}</span>
              </div>
              <div className="font-bold text-xs sm:text-sm text-neutral-900 truncate">
                {tee2Product.name}
              </div>
            </button>
          </div>

          {/* Step Instructions */}
          <div className="flex items-center justify-between text-xs">
            <span className="font-extrabold uppercase text-neutral-800 tracking-wider">
              {activeStep === 1 ? '👉 SELECT DESIGN & SIZE FOR TEE #1:' : '👉 SELECT DESIGN & SIZE FOR TEE #2:'}
            </span>

            <button
              onClick={onOpenSizeGuide}
              className="text-neutral-600 underline font-bold hover:text-black"
            >
              Check Size Guide 📏
            </button>
          </div>

          {/* Size Pills for current active step */}
          <div className="bg-neutral-100 p-3 rounded-lg flex items-center justify-between gap-3">
            <span className="text-xs font-black uppercase text-neutral-700">
              CHOOSE SIZE FOR TEE #{activeStep}:
            </span>
            <div className="flex gap-1.5">
              {(['S', 'M', 'L', 'XL', 'XXL'] as const).map((size) => {
                const currentSize = activeStep === 1 ? tee1Size : tee2Size;
                const isSelected = currentSize === size;

                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      if (activeStep === 1) setTee1Size(size);
                      else setTee2Size(size);
                    }}
                    className={`w-9 h-8 rounded text-xs font-black transition-all ${
                      isSelected
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-white text-neutral-800 border border-neutral-300 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid for Selection */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {products.map((p) => {
              const isSelected =
                activeStep === 1 ? tee1Product.id === p.id : tee2Product.id === p.id;

              return (
                <div
                  key={p.id}
                  onClick={() => {
                    if (activeStep === 1) {
                      setTee1Product(p);
                      // automatically nudge to step 2 if on step 1
                      setActiveStep(2);
                    } else {
                      setTee2Product(p);
                    }
                  }}
                  className={`p-2 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-black bg-neutral-900 text-white shadow-md'
                      : 'border-neutral-200 hover:border-neutral-500 bg-white text-neutral-900'
                  }`}
                >
                  <div className="aspect-[3/4] rounded overflow-hidden bg-neutral-100 relative mb-2">
                    <img
                      src={p.images.front}
                      alt={p.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 bg-amber-400 text-black w-6 h-6 rounded-full flex items-center justify-center shadow">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    )}
                    <div className="absolute bottom-1 left-1 bg-black/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                      180 GSM
                    </div>
                  </div>

                  <div className="text-xs font-bold truncate uppercase tracking-tight">
                    {p.name}
                  </div>
                  <div className="text-[11px] font-semibold opacity-75 truncate">
                    {p.color}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Footer Checkout Bar */}
        <div className="p-4 sm:p-5 bg-neutral-900 text-white border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="font-bold text-white">🚚 Free Express Delivery + COD Available</div>
              <div className="text-neutral-400 text-[11px]">7-Day Hassle-Free Doorstep Exchanges</div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleAddCombo}
              className="w-full sm:w-auto bg-amber-400 hover:bg-yellow-300 text-black font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-md uppercase tracking-wider flex items-center justify-center gap-2 transition-all transform active:scale-95 shadow-lg shadow-amber-400/20"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ADD 2 TEES TO BAG • ₹999</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
