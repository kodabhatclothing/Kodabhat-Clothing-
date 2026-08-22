import React from 'react';
import { Layers, Maximize2, RotateCcw, Banknote, ShieldCheck } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const trustItems = [
    {
      icon: Layers,
      title: 'PREMIUM 180 GSM',
      desc: 'Heavyweight premium fabric',
      highlight: '100% Cotton'
    },
    {
      icon: Maximize2,
      title: 'OVERSIZED FIT',
      desc: 'Relaxed streetwear fit',
      highlight: 'Drop Shoulder'
    },
    {
      icon: RotateCcw,
      title: '7 DAYS RETURNS',
      desc: 'Easy return & exchange',
      highlight: 'Doorstep Pickup'
    },
    {
      icon: Banknote,
      title: 'COD AVAILABLE',
      desc: 'Pay safely on delivery',
      highlight: 'All India PINs'
    },
  ];

  return (
    <section className="w-full bg-[#F7F7F7] py-6 sm:py-8 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white border border-neutral-200 hover:border-neutral-400 p-4 sm:p-5 rounded-lg flex items-start gap-3 sm:gap-4 transition-all duration-200 hover:shadow-sm group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-neutral-100 group-hover:bg-black text-neutral-900 group-hover:text-white rounded-md flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75]" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-xs sm:text-sm text-neutral-900 uppercase tracking-tight truncate">
                    {item.title}
                  </div>
                  <p className="text-[11px] sm:text-xs text-neutral-600 font-medium mt-0.5 leading-snug">
                    {item.desc}
                  </p>
                  <span className="inline-block mt-1 text-[9px] sm:text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                    {item.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
