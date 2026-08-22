import React, { useState } from 'react';
import { SIZE_CHART } from '../data/products';
import { X, Check, Ruler, Info } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-2xl bg-white text-neutral-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-neutral-200 bg-neutral-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="font-display font-extrabold text-base sm:text-lg uppercase tracking-tight">
                180 GSM OVERSIZED SIZE GUIDE
              </h3>
              <p className="text-xs text-neutral-400 font-medium">
                Engineered with drop shoulders and relaxed streetwear drape
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white rounded-md transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          
          {/* Unit Toggle */}
          <div className="flex items-center justify-between bg-neutral-100 p-2 rounded-lg">
            <span className="font-bold text-neutral-700 uppercase tracking-wider text-xs">
              MEASUREMENT UNIT:
            </span>
            <div className="flex bg-white rounded border border-neutral-300 p-0.5 text-xs font-black">
              <button
                type="button"
                onClick={() => setUnit('in')}
                className={`px-3 py-1 rounded transition-colors ${unit === 'in' ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'}`}
              >
                INCHES
              </button>
              <button
                type="button"
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 rounded transition-colors ${unit === 'cm' ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'}`}
              >
                CENTIMETERS
              </button>
            </div>
          </div>

          {/* Size Chart Table */}
          <div className="overflow-x-auto border border-neutral-200 rounded-lg">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-900 text-white uppercase text-[11px] font-extrabold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Chest ({unit === 'in' ? 'Inches' : 'CM'})</th>
                  <th className="py-3 px-4">Length ({unit === 'in' ? 'Inches' : 'CM'})</th>
                  <th className="py-3 px-4">Shoulder ({unit === 'in' ? 'Inches' : 'CM'})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 font-semibold">
                {SIZE_CHART.map((row) => (
                  <tr key={row.size} className="hover:bg-neutral-50">
                    <td className="py-3 px-4 font-black text-neutral-900 bg-neutral-50/50">
                      {row.size}
                    </td>
                    <td className="py-3 px-4 text-neutral-700">
                      {unit === 'in' ? row.chestIn : row.chestCm}
                    </td>
                    <td className="py-3 px-4 text-neutral-700">
                      {unit === 'in' ? row.lengthIn : row.lengthCm}
                    </td>
                    <td className="py-3 px-4 text-neutral-700">
                      {unit === 'in' ? row.shoulderIn : row.shoulderCm}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Streetwear Fit Notes */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 space-y-2 text-neutral-800">
            <div className="font-extrabold text-amber-950 flex items-center gap-1.5 text-xs uppercase tracking-wider">
              <Info className="w-4 h-4 text-amber-700" />
              HOW OUR OVERSIZED CUT FITS:
            </div>
            <ul className="space-y-1.5 text-xs text-neutral-700 font-medium">
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                <span><strong>Standard Oversized:</strong> Order your true standard t-shirt size for the intended drop-shoulder boxy streetwear silhouette.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                <span><strong>Slim / Regular Fit:</strong> Order 1 size smaller if you prefer a standard tailored fit.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                <span><strong>Model Stats:</strong> Model is 6&apos;0&quot; (183cm), chest 39&quot;, wearing size <strong>L</strong>.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Button */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-white px-6 py-2 rounded-md font-bold text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            GOT IT
          </button>
        </div>
      </div>
    </div>
  );
};
