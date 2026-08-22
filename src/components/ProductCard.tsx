import React, { useState } from 'react';
import { Product } from '../types';
import { Heart, Star, ShoppingBag, Flame, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onOpenProductDetail: (product: Product) => void;
  onAddToCart: (product: Product, size: 'S' | 'M' | 'L' | 'XL' | 'XXL') => void;
  onOpenComboBuilder: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenProductDetail,
  onAddToCart,
  onOpenComboBuilder,
}) => {
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L' | 'XL' | 'XXL'>('L');
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1400);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product);
  };

  return (
    <div
      onClick={() => onOpenProductDetail(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white border border-neutral-200 hover:border-neutral-900 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:shadow-md cursor-pointer"
    >
      {/* Product Image Area */}
      <div className="relative w-full aspect-[3/4] bg-neutral-100 overflow-hidden">
        
        {/* Front & Back Images (with smooth hover crossfade) */}
        <img
          src={isHovered ? product.images.back || product.images.front : product.images.front}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Top-Left Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          <span className="bg-black text-white text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider shadow">
            {product.discountPercent}% OFF
          </span>
          {product.isBestseller && (
            <span className="bg-amber-400 text-black text-[9px] font-black px-1.5 py-0.2 rounded uppercase tracking-tighter flex items-center gap-0.5 shadow">
              <Flame className="w-3 h-3 fill-black" /> BESTSELLER
            </span>
          )}
        </div>

        {/* Top-Right Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 shadow-sm ${
            isWishlisted
              ? 'bg-red-50 text-red-600 border border-red-200'
              : 'bg-white/90 hover:bg-white text-neutral-700 hover:text-black border border-neutral-200'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-600 text-red-600' : ''}`} />
        </button>

        {/* Hover Quick View Pill */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:flex items-center gap-1.5 bg-black/85 text-white text-[11px] font-bold px-3 py-1.5 rounded-full backdrop-blur-xs shadow-lg">
          <Eye className="w-3.5 h-3.5" />
          <span>VIEW PRODUCT</span>
        </div>

        {/* Bottom Combo Promo Ribbon */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onOpenComboBuilder();
          }}
          className="absolute bottom-0 inset-x-0 bg-amber-400 text-black text-[10px] sm:text-[11px] font-black py-1 px-2 flex items-center justify-center gap-1 text-center tracking-tight hover:bg-yellow-300 transition-colors z-10"
        >
          <Flame className="w-3 h-3 fill-black" />
          <span>BUY 2 @ ₹999 ELIGIBLE</span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        
        {/* Rating and Reviews */}
        <div className="flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1 bg-neutral-100 px-1.5 py-0.5 rounded text-neutral-800 font-bold">
            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span>{product.rating}</span>
            <span className="text-neutral-400 font-normal">({product.reviewCount})</span>
          </div>

          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
            180 GSM COTTON
          </span>
        </div>

        {/* Product Title */}
        <div>
          <h3 className="font-bold text-xs sm:text-sm text-neutral-900 line-clamp-1 group-hover:text-black uppercase tracking-tight">
            {product.name}
          </h3>
          <p className="text-[11px] text-neutral-500 truncate mt-0.5">
            {product.subtitle}
          </p>
        </div>

        {/* Price Row: Selling Price ₹599 + MRP ₹999 + Discount */}
        <div className="flex items-baseline gap-2 pt-0.5">
          <span className="text-base sm:text-lg font-black text-neutral-900 font-display">
            ₹{product.price}
          </span>
          <span className="text-xs sm:text-sm text-neutral-400 line-through font-medium">
            ₹{product.mrp}
          </span>
          <span className="text-[11px] font-extrabold text-emerald-700">
            Save ₹{product.mrp - product.price}
          </span>
        </div>

        {/* Quick Size Selector */}
        <div className="space-y-1.5 pt-1" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between text-[10px] font-bold text-neutral-500 uppercase">
            <span>SELECT SIZE:</span>
            <span className="text-neutral-900 font-black">{selectedSize} (Oversized)</span>
          </div>

          <div className="grid grid-cols-5 gap-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`py-1 text-[11px] font-black rounded border transition-all ${
                  selectedSize === size
                    ? 'bg-black text-white border-black shadow-xs'
                    : 'bg-neutral-50 text-neutral-800 border-neutral-200 hover:border-neutral-400 hover:bg-neutral-100'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* ADD TO CART Button */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className={`w-full py-2.5 rounded-md font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all mt-1 ${
            addedAnimation
              ? 'bg-emerald-600 text-white'
              : 'bg-neutral-900 hover:bg-black text-white active:scale-98 shadow-sm'
          }`}
        >
          {addedAnimation ? (
            <>
              <Check className="w-4 h-4" />
              <span>ADDED TO BAG</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>ADD TO CART • ₹{product.price}</span>
            </>
          )}
        </button>

      </div>
    </div>
  );
};
