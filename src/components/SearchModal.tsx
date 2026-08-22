import React, { useState } from 'react';
import { Product } from '../types';
import { Search, X, Flame, ArrowRight, Star } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onOpenComboBuilder: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onOpenComboBuilder,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const popularTags = [
    '180 GSM Black Tee',
    'Tokyo Cyberpunk',
    'Mineral Wash',
    'Buy 2 @ ₹999',
    'Drop Shoulder',
    'Oversized White',
    'Graphic Tees',
  ];

  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-2xl bg-white text-neutral-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 bg-neutral-900 text-white flex items-center gap-3 border-b border-neutral-800">
          <Search className="w-5 h-5 text-amber-400 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search 180 GSM oversized t-shirts, graphics, black tees..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-white placeholder-neutral-400 text-sm sm:text-base font-semibold focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-neutral-400 hover:text-white p-1"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white rounded ml-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Popular Tags */}
        <div className="p-3 bg-neutral-50 border-b border-neutral-200 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
          <span className="font-bold text-neutral-500 uppercase shrink-0">TRENDING:</span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag.replace(' @ ₹999', ''))}
              className="bg-white hover:bg-neutral-200 text-neutral-800 border border-neutral-200 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="p-4 sm:p-6 overflow-y-auto max-h-[60vh] space-y-3">
          {query ? (
            results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-lg border border-neutral-200 hover:border-black bg-white hover:bg-neutral-50 transition-all cursor-pointer"
                  >
                    <img
                      src={p.images.front}
                      alt={p.name}
                      className="w-14 h-18 object-cover rounded bg-neutral-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-neutral-900 uppercase truncate">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-neutral-500 font-medium truncate mt-0.5">
                        180 GSM • {p.color}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-black text-xs text-black">₹{p.price}</span>
                        <span className="text-[10px] text-neutral-400 line-through">₹{p.mrp}</span>
                        <span className="text-[9px] bg-amber-400 text-black px-1 rounded font-black">
                          BUY 2 @ ₹999
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 space-y-3">
                <Search className="w-10 h-10 text-neutral-300 mx-auto" />
                <p className="text-neutral-700 font-bold text-sm">
                  No products matched &quot;{query}&quot;
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onOpenComboBuilder();
                  }}
                  className="bg-black text-amber-400 text-xs px-4 py-2 rounded font-black uppercase inline-flex items-center gap-1.5"
                >
                  <Flame className="w-3.5 h-3.5 fill-amber-400" />
                  <span>Check ₹999 Combo Deals</span>
                </button>
              </div>
            )
          ) : (
            <div className="space-y-4">
              <div className="text-xs font-black uppercase text-neutral-500">
                RECOMMENDED BESTSELLERS:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {products.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                    className="flex items-center gap-3 p-2 rounded-lg border border-neutral-200 hover:border-black cursor-pointer bg-white"
                  >
                    <img
                      src={p.images.front}
                      alt={p.name}
                      className="w-12 h-16 object-cover rounded bg-neutral-100"
                    />
                    <div className="min-w-0 flex-1 text-xs">
                      <div className="font-bold text-neutral-900 truncate uppercase">{p.name}</div>
                      <div className="text-neutral-500 font-semibold mt-0.5">₹{p.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
