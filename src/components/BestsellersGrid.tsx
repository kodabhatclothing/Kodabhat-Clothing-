import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Flame, Sparkles, Filter } from 'lucide-react';

interface BestsellersGridProps {
  products: Product[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onOpenProductDetail: (product: Product) => void;
  onAddToCart: (product: Product, size: 'S' | 'M' | 'L' | 'XL' | 'XXL') => void;
  onOpenComboBuilder: () => void;
}

export const BestsellersGrid: React.FC<BestsellersGridProps> = ({
  products,
  activeFilter,
  onFilterChange,
  wishlistIds,
  onToggleWishlist,
  onOpenProductDetail,
  onAddToCart,
  onOpenComboBuilder,
}) => {
  const filterTabs = [
    { id: 'all', label: 'ALL TEES' },
    { id: 'black', label: 'BLACK' },
    { id: 'graphic', label: 'GRAPHIC' },
    { id: 'new-arrivals', label: 'NEW ARRIVALS' },
    { id: 'bestsellers', label: 'BESTSELLERS' },
  ];

  // Filter products according to tab
  const filteredProducts = products.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'black') return item.category === 'black' || item.colorHex.toLowerCase().includes('08') || item.colorHex.toLowerCase().includes('0a') || item.colorHex.toLowerCase().includes('14');
    if (activeFilter === 'graphic') return item.category === 'graphic';
    if (activeFilter === 'new-arrivals') return item.isNewDrop;
    if (activeFilter === 'bestsellers') return item.isBestseller;
    if (activeFilter === 'oversized') return true;
    if (activeFilter === 'premium') return item.category === 'premium';
    return true;
  });

  return (
    <section id="bestsellers" className="w-full py-10 sm:py-16 bg-[#F7F7F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading & Subheading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-amber-400 text-black text-[11px] font-black px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-black" /> TRENDING NOW
              </span>
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                HEAVYWEIGHT 180 GSM
              </span>
            </div>

            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-neutral-900 uppercase tracking-tight flex items-center gap-2">
              🔥 BESTSELLERS
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-medium mt-1">
              Premium 180 GSM Oversized T-Shirts • Crafted for pure streetwear drapes
            </p>
          </div>

          {/* Special Buy 2 Callout Button */}
          <button
            onClick={onOpenComboBuilder}
            className="bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-extrabold px-4 py-2.5 rounded-md border border-amber-400/50 flex items-center gap-2 self-start md:self-auto shadow-sm group cursor-pointer"
          >
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>BUILD COMBO @ ₹999</span>
            <span className="text-[10px] bg-amber-400 text-black px-1.5 py-0.5 rounded font-black">
              SAVE ₹199
            </span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar border-b border-neutral-200 mb-8">
          <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-500 mr-2 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>FILTER:</span>
          </div>

          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onFilterChange(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-black text-white shadow-sm'
                    : 'bg-white text-neutral-700 hover:bg-neutral-200 hover:text-black border border-neutral-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Responsive Product Grid */}
        {/* Desktop: 4 cols (or 5-6 on wide), Tablet: 3 cols, Mobile: 2 cols */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProductDetail={onOpenProductDetail}
              onAddToCart={onAddToCart}
              onOpenComboBuilder={onOpenComboBuilder}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg border border-neutral-200">
            <Sparkles className="w-8 h-8 text-neutral-400 mx-auto mb-2" />
            <p className="text-neutral-700 font-bold">No products found in this category.</p>
            <button
              onClick={() => onFilterChange('all')}
              className="mt-3 text-xs bg-black text-white px-4 py-2 rounded font-bold uppercase"
            >
              Show All 180 GSM Tees
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
