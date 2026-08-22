import React, { useState } from 'react';
import { Product } from '../types';
import { PINCODE_DATABASE } from '../data/products';
import { 
  X, Star, Heart, Flame, Truck, RotateCcw, ShieldCheck, ChevronDown, ChevronUp, 
  Ruler, Check, Plus, Minus, ShoppingBag, Zap, MapPin, Sparkles, Layers 
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: 'S' | 'M' | 'L' | 'XL' | 'XXL', quantity: number) => void;
  onBuyNow: (product: Product, size: 'S' | 'M' | 'L' | 'XL' | 'XXL', quantity: number) => void;
  onOpenSizeGuide: () => void;
  onOpenComboBuilder: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onOpenSizeGuide,
  onOpenComboBuilder,
}) => {
  const [selectedImageKey, setSelectedImageKey] = useState<'front' | 'back' | 'fabric' | 'model'>('front');
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L' | 'XL' | 'XXL'>('L');
  const [quantity, setQuantity] = useState(1);
  const [selectedTier, setSelectedTier] = useState<1 | 2 | 3>(2); // Default to Tier 2: BUY 2 @ 999!

  // Pincode Checker State
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<{
    city: string;
    state: string;
    days: number;
    cod: boolean;
    date: string;
  } | null>(null);
  const [pincodeChecked, setPincodeChecked] = useState(false);

  // Accordion open states
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    fabric: true,
    fit: true,
    quality: false,
    care: false,
    shipping: false,
    returns: false,
  });

  if (!isOpen || !product) return null;

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length < 6) return;

    const matched = PINCODE_DATABASE[pincode.slice(0, 6)] || {
      city: 'Metro / City Area',
      state: 'India',
      days: 3,
      cod: true,
    };

    // Calculate delivery date string
    const d = new Date();
    d.setDate(d.getDate() + matched.days);
    const dateStr = d.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });

    setPincodeResult({
      ...matched,
      date: dateStr,
    });
    setPincodeChecked(true);
  };

  const imagesList = [
    { key: 'front' as const, label: 'Front View', url: product.images.front },
    { key: 'back' as const, label: 'Back View', url: product.images.back },
    { key: 'fabric' as const, label: '180 GSM Fabric', url: product.images.fabric },
    { key: 'model' as const, label: 'Model Streetwear View', url: product.images.model },
  ];

  const handleAddToCartClick = () => {
    if (selectedTier === 2) {
      onOpenComboBuilder();
      onClose();
    } else {
      onAddToCart(product, selectedSize, quantity);
    }
  };

  const handleBuyNowClick = () => {
    if (selectedTier === 2) {
      onOpenComboBuilder();
      onClose();
    } else {
      onBuyNow(product, selectedSize, quantity);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl bg-white text-neutral-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Close button */}
        <div className="absolute top-3 right-3 z-30">
          <button
            onClick={onClose}
            className="w-9 h-9 bg-black/75 hover:bg-black text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
            
            {/* LEFT: Multi-Angle Image Gallery */}
            <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3">
              {/* Thumbnails list */}
              <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-visible shrink-0 pb-2 sm:pb-0">
                {imagesList.map((img) => (
                  <button
                    key={img.key}
                    onClick={() => setSelectedImageKey(img.key)}
                    className={`w-16 h-20 sm:w-20 sm:h-24 rounded-md overflow-hidden border-2 transition-all shrink-0 relative ${
                      selectedImageKey === img.key
                        ? 'border-black ring-2 ring-black/30'
                        : 'border-neutral-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.label}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-0 inset-x-0 bg-black/75 text-white text-[8px] font-bold py-0.5 text-center truncate px-0.5">
                      {img.key.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>

              {/* Main Large Image */}
              <div className="relative flex-1 aspect-[3/4] bg-neutral-100 rounded-lg overflow-hidden border border-neutral-200">
                <img
                  src={product.images[selectedImageKey] || product.images.front}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />

                {/* Badges on main image */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="bg-black text-white text-xs font-black px-2.5 py-1 rounded uppercase tracking-wider shadow">
                    180 GSM HEAVYWEIGHT
                  </span>
                  <span className="bg-amber-400 text-black text-[11px] font-black px-2 py-0.5 rounded uppercase tracking-tighter flex items-center gap-1 shadow">
                    <Flame className="w-3.5 h-3.5 fill-black" /> {product.discountPercent}% OFF
                  </span>
                </div>

                {/* Wishlist toggle */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className="absolute top-3 right-3 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md text-neutral-800"
                  aria-label="Wishlist"
                >
                  <Heart
                    className={`w-5 h-5 ${isWishlisted ? 'fill-red-600 text-red-600' : ''}`}
                  />
                </button>
              </div>
            </div>

            {/* RIGHT: Product Meta, Pricing, Combo Boxes & Buy Options */}
            <div className="lg:col-span-6 flex flex-col space-y-4 sm:space-y-5">
              
              {/* Category & Tags */}
              <div className="flex items-center justify-between text-xs text-neutral-500 font-bold uppercase tracking-wider">
                <span>HOME / OVERSIZED T-SHIRTS</span>
                <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  ✓ IN STOCK (SHIPS IN 24H)
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h1 className="font-display font-black text-xl sm:text-2xl lg:text-3xl text-neutral-900 uppercase tracking-tight leading-tight">
                  {product.name}
                </h1>
                <p className="text-xs sm:text-sm text-neutral-600 font-medium mt-1">
                  {product.subtitle}
                </p>
              </div>

              {/* Rating Reviews */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-neutral-900 text-white px-2.5 py-1 rounded text-xs font-black">
                  <span>★ {product.rating}</span>
                </div>
                <span className="text-xs text-neutral-600 font-semibold underline cursor-pointer">
                  {product.reviewCount} Verified Customer Reviews
                </span>
              </div>

              {/* Single Price vs MRP */}
              <div className="flex items-baseline gap-3 p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                <span className="font-display font-black text-2xl sm:text-3xl text-neutral-900">
                  ₹{product.price}
                </span>
                <span className="text-sm text-neutral-400 line-through font-semibold">
                  MRP ₹{product.mrp}
                </span>
                <span className="bg-emerald-700 text-white text-xs font-black px-2 py-0.5 rounded uppercase">
                  Save ₹{product.mrp - product.price} (40% OFF)
                </span>
              </div>

              {/* DEDICATED TIER OFFER BOX (BUY 1 @ 599 | BUY 2 @ 999 BEST VALUE | BUY 3 @ 1499) */}
              <div className="border-2 border-black rounded-lg p-3.5 bg-neutral-900 text-white space-y-3 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-black text-amber-400 uppercase tracking-wider">
                    <Flame className="w-4 h-4 fill-amber-400" />
                    SPECIAL STREETWEAR QUANTITY OFFER
                  </div>
                  <span className="text-[10px] text-neutral-400">MIX ANY DESIGNS</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {/* BUY 1 */}
                  <div
                    onClick={() => setSelectedTier(1)}
                    className={`p-2.5 rounded border text-center cursor-pointer transition-all ${
                      selectedTier === 1
                        ? 'border-white bg-white/15'
                        : 'border-neutral-700 hover:border-neutral-500 bg-black/40'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-neutral-300 uppercase">BUY 1</div>
                    <div className="font-black text-sm sm:text-base text-white">₹599</div>
                    <div className="text-[9px] text-neutral-400">Standard</div>
                  </div>

                  {/* BUY 2 (BEST VALUE - HIGHLIGHTED) */}
                  <div
                    onClick={() => setSelectedTier(2)}
                    className={`p-2.5 rounded border-2 text-center cursor-pointer transition-all relative ${
                      selectedTier === 2
                        ? 'border-amber-400 bg-amber-400/20 shadow-md shadow-amber-400/10'
                        : 'border-amber-400/60 hover:border-amber-400 bg-black/40'
                    }`}
                  >
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-400 text-black text-[8px] font-black px-1.5 py-0.2 rounded uppercase whitespace-nowrap">
                      ★ BEST VALUE
                    </span>
                    <div className="text-[11px] font-extrabold text-amber-300 uppercase">BUY 2</div>
                    <div className="font-black text-base sm:text-lg text-amber-400">₹999</div>
                    <div className="text-[9px] text-emerald-400 font-bold">SAVE ₹199</div>
                  </div>

                  {/* BUY 3 */}
                  <div
                    onClick={() => setSelectedTier(3)}
                    className={`p-2.5 rounded border text-center cursor-pointer transition-all ${
                      selectedTier === 3
                        ? 'border-white bg-white/15'
                        : 'border-neutral-700 hover:border-neutral-500 bg-black/40'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-neutral-300 uppercase">BUY 3</div>
                    <div className="font-black text-sm sm:text-base text-white">₹1,499</div>
                    <div className="text-[9px] text-emerald-400 font-bold">SAVE ₹298</div>
                  </div>
                </div>

                {selectedTier === 2 && (
                  <div 
                    onClick={onOpenComboBuilder}
                    className="bg-amber-400 text-black p-2 rounded text-xs font-bold flex items-center justify-between cursor-pointer hover:bg-yellow-300 transition-colors"
                  >
                    <span>👉 Click to mix any 2 designs & sizes for ₹999</span>
                    <span className="underline font-black text-[11px]">PICK DESIGNS →</span>
                  </div>
                )}
              </div>

              {/* Size Selector & Guide */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-neutral-800 uppercase tracking-wider">
                    SELECT SIZE (OVERSIZED FIT):
                  </span>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="text-xs font-bold text-neutral-900 underline flex items-center gap-1 hover:text-amber-700"
                  >
                    <Ruler className="w-3.5 h-3.5" /> Size Guide
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 text-xs sm:text-sm font-black rounded-md border-2 transition-all ${
                        selectedSize === size
                          ? 'border-black bg-black text-white shadow-sm'
                          : 'border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color & Quantity Row */}
              <div className="flex items-center justify-between gap-4 pt-1">
                <div>
                  <span className="text-xs font-bold text-neutral-500 uppercase">COLOR:</span>
                  <div className="text-xs font-extrabold text-neutral-900 mt-0.5 flex items-center gap-1.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-neutral-300"
                      style={{ backgroundColor: product.colorHex }}
                    />
                    {product.color}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <span className="text-xs font-bold text-neutral-500 uppercase">QUANTITY:</span>
                  <div className="flex items-center border border-neutral-300 rounded mt-0.5">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-2.5 py-1 text-neutral-600 hover:text-black font-bold"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-black text-neutral-900">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-2.5 py-1 text-neutral-600 hover:text-black font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* CTA Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAddToCartClick}
                  className="w-full bg-neutral-900 hover:bg-black text-white py-3.5 rounded-md font-extrabold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-all transform active:scale-98 shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {selectedTier === 2 ? 'BUILD COMBO @ ₹999' : `ADD TO CART • ₹${product.price * quantity}`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNowClick}
                  className="w-full bg-amber-400 hover:bg-yellow-300 text-black py-3.5 rounded-md font-extrabold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-all transform active:scale-98 shadow-md"
                >
                  <Zap className="w-4 h-4 fill-black" />
                  <span>BUY NOW (COD AVAILABLE)</span>
                </button>
              </div>

              {/* COD & Delivery Estimate Pincode Checker */}
              <div className="border border-neutral-200 rounded-lg p-3.5 bg-neutral-50 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-900 uppercase">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  <span>CHECK COD & DELIVERY TIME</span>
                </div>

                <form onSubmit={handleCheckPincode} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter 6-digit Pincode (e.g. 110001)"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    className="flex-1 bg-white border border-neutral-300 px-3 py-2 rounded text-xs font-semibold focus:outline-none focus:border-black"
                  />
                  <button
                    type="submit"
                    className="bg-black text-white px-4 py-2 rounded text-xs font-bold uppercase hover:bg-neutral-800"
                  >
                    CHECK
                  </button>
                </form>

                {pincodeChecked && pincodeResult && (
                  <div className="pt-2 text-xs border-t border-neutral-200 text-neutral-800 space-y-1">
                    <div className="flex items-center gap-1.5 text-emerald-700 font-extrabold">
                      <Check className="w-4 h-4" />
                      <span>Delivery Available for {pincodeResult.city}, {pincodeResult.state}</span>
                    </div>
                    <div className="text-neutral-600 font-medium">
                      🚚 Estimated Delivery: <strong>{pincodeResult.date}</strong> (Free Shipping)
                    </div>
                    <div className="text-neutral-600 font-medium">
                      💵 Cash on Delivery (COD): <strong>Available</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Product Information Expandable Accordions */}
              <div className="border-t border-neutral-200 pt-4 space-y-2">
                
                {/* Accordion 1: FABRIC */}
                <div className="border border-neutral-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => toggleAccordion('fabric')}
                    className="w-full p-3 bg-neutral-50 hover:bg-neutral-100 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-left"
                  >
                    <span className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-neutral-700" /> FABRIC DETAILS
                    </span>
                    {openAccordions.fabric ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.fabric && (
                    <div className="p-3 text-xs text-neutral-700 font-medium bg-white space-y-1 leading-relaxed">
                      <p>• <strong>180 GSM Heavyweight Cotton:</strong> Pure 100% super combed cotton with dense jersey knit.</p>
                      <p>• <strong>Bio-Washed & Pre-Shrunk:</strong> Super soft hand-feel that will not shrink or lose shape.</p>
                      <p>• <strong>High Opacity:</strong> Zero transparency, perfect for everyday Indian street style.</p>
                    </div>
                  )}
                </div>

                {/* Accordion 2: FIT */}
                <div className="border border-neutral-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => toggleAccordion('fit')}
                    className="w-full p-3 bg-neutral-50 hover:bg-neutral-100 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-left"
                  >
                    <span>FIT & SILHOUETTE</span>
                    {openAccordions.fit ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.fit && (
                    <div className="p-3 text-xs text-neutral-700 font-medium bg-white space-y-1 leading-relaxed">
                      <p>• <strong>Drop Shoulder:</strong> Authentic relaxed streetwear shoulders with wide chest drape.</p>
                      <p>• <strong>Boxy Silhouette:</strong> Sits cleanly at the hips without bunching.</p>
                      <p>• <strong>Ribbed Neckline:</strong> 2.5cm heavy-duty lycra collar that prevents sagging.</p>
                    </div>
                  )}
                </div>

                {/* Accordion 3: QUALITY */}
                <div className="border border-neutral-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => toggleAccordion('quality')}
                    className="w-full p-3 bg-neutral-50 hover:bg-neutral-100 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-left"
                  >
                    <span>QUALITY & CRAFTSMANSHIP</span>
                    {openAccordions.quality ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.quality && (
                    <div className="p-3 text-xs text-neutral-700 font-medium bg-white leading-relaxed">
                      Double-needle reinforced hems, color-fast dyeing tested for 50+ washes, and high-density breathable discharge screen prints that never peel or crack.
                    </div>
                  )}
                </div>

                {/* Accordion 4: CARE INSTRUCTIONS */}
                <div className="border border-neutral-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => toggleAccordion('care')}
                    className="w-full p-3 bg-neutral-50 hover:bg-neutral-100 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-left"
                  >
                    <span>CARE INSTRUCTIONS</span>
                    {openAccordions.care ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.care && (
                    <div className="p-3 text-xs text-neutral-700 font-medium bg-white leading-relaxed space-y-1">
                      <p>• Machine wash cold with like colors inside out.</p>
                      <p>• Do not iron directly on graphic prints (iron on reverse).</p>
                      <p>• Line dry in shade to preserve deep black dye depth.</p>
                    </div>
                  )}
                </div>

                {/* Accordion 5: SHIPPING */}
                <div className="border border-neutral-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => toggleAccordion('shipping')}
                    className="w-full p-3 bg-neutral-50 hover:bg-neutral-100 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-left"
                  >
                    <span>SHIPPING & DELIVERY</span>
                    {openAccordions.shipping ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.shipping && (
                    <div className="p-3 text-xs text-neutral-700 font-medium bg-white leading-relaxed">
                      Orders are dispatched within 24 hours via express couriers (Delhivery, Bluedart, Xpressbees). Metro delivery in 2-3 business days; rest of India in 3-5 days. Free shipping on all orders.
                    </div>
                  )}
                </div>

                {/* Accordion 6: RETURNS & EXCHANGE */}
                <div className="border border-neutral-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => toggleAccordion('returns')}
                    className="w-full p-3 bg-neutral-50 hover:bg-neutral-100 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-left"
                  >
                    <span>7 DAYS RETURNS & EXCHANGES</span>
                    {openAccordions.returns ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.returns && (
                    <div className="p-3 text-xs text-neutral-700 font-medium bg-white leading-relaxed">
                      We offer a 100% hassle-free 7-day doorstep pickup exchange for size changes or returns. Instant refund or replacement upon pickup verification.
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
