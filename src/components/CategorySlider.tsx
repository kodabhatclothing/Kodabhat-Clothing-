import React from 'react';
import { CATEGORIES } from '../data/products';
import { ChevronRight } from 'lucide-react';

interface CategorySliderProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategorySlider: React.FC<CategorySliderProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <section className="w-full py-8 sm:py-12 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl text-neutral-900 uppercase tracking-tight">
              SHOP BY CATEGORY
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 font-medium mt-0.5">
              180 GSM Heavyweight Streetwear Collections
            </p>
          </div>

          <button
            onClick={() => onSelectCategory('all')}
            className="text-xs sm:text-sm font-bold text-neutral-900 hover:text-amber-600 flex items-center gap-1 uppercase tracking-wider transition-colors"
          >
            VIEW ALL <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Circular Categories: Horizontal on Desktop, Horizontally Scrollable on Mobile */}
        <div className="flex items-start gap-4 sm:gap-6 lg:gap-8 overflow-x-auto pb-3 pt-1 no-scrollbar sm:justify-between">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="flex flex-col items-center flex-shrink-0 group cursor-pointer text-center focus:outline-none transition-transform active:scale-95"
                style={{ width: '105px' }}
              >
                {/* Circular Image Container */}
                <div
                  className={`w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full p-1 transition-all duration-300 relative ${
                    isSelected
                      ? 'ring-3 ring-black shadow-md'
                      : 'ring-2 ring-neutral-200 group-hover:ring-black/70 group-hover:shadow-lg'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-neutral-100 relative">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  </div>

                  {/* Micro tag */}
                  {cat.tag && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] sm:text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase tracking-tighter shadow whitespace-nowrap">
                      {cat.tag}
                    </span>
                  )}
                </div>

                {/* Category Label */}
                <span
                  className={`mt-3 text-xs sm:text-sm font-bold tracking-tight uppercase leading-tight transition-colors ${
                    isSelected ? 'text-black font-extrabold underline underline-offset-4' : 'text-neutral-800 group-hover:text-black'
                  }`}
                >
                  {cat.name}
                </span>

                <span className="text-[10px] text-neutral-400 font-semibold mt-0.5">
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
