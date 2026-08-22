import React, { useState } from 'react';
import { Tag, Check, ArrowRight, Sparkles, Copy } from 'lucide-react';

interface FirstOrderOfferProps {
  onCouponClaimed?: (couponCode: string) => void;
}

export const FirstOrderOffer: React.FC<FirstOrderOfferProps> = ({ onCouponClaimed }) => {
  const [email, setEmail] = useState('');
  const [claimed, setClaimed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setClaimed(true);
    if (onCouponClaimed) {
      onCouponClaimed('FIRST50');
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText('FIRST50');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full py-12 sm:py-16 bg-[#080808] text-white relative overflow-hidden border-t border-neutral-800">
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-5">
        
        {/* Tag */}
        <div className="inline-flex items-center gap-1.5 bg-amber-400/15 border border-amber-400/40 text-amber-300 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>WELCOME PRIVILEGE</span>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-white">
            GET ₹50 OFF ON YOUR FIRST ORDER
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-lg mx-auto">
            Subscribe for new drops, exclusive offers & latest collections.
          </p>
        </div>

        {/* Form or Claimed State */}
        {claimed ? (
          <div className="bg-neutral-900 border border-amber-400/60 p-4 sm:p-6 rounded-xl max-w-md mx-auto space-y-3 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-center gap-2 text-amber-400 font-black text-sm uppercase">
              <Check className="w-5 h-5 text-emerald-400" />
              <span>YOUR ₹50 WELCOME COUPON IS READY!</span>
            </div>

            <div className="flex items-center justify-between bg-black border border-neutral-700 p-2.5 rounded-md">
              <div className="flex items-center gap-2 pl-2">
                <Tag className="w-4 h-4 text-amber-400" />
                <span className="font-mono font-black text-base text-white tracking-widest">
                  FIRST50
                </span>
              </div>

              <button
                onClick={handleCopyCode}
                className="bg-amber-400 hover:bg-yellow-300 text-black px-3.5 py-1.5 rounded text-xs font-black uppercase flex items-center gap-1 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> COPIED
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> COPY CODE
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] text-neutral-400">
              Apply code <strong>FIRST50</strong> at checkout or inside your bag to save ₹50 instantly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-neutral-900 border border-neutral-700 text-white placeholder-neutral-500 px-4 py-3.5 rounded-md text-xs sm:text-sm font-medium focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="bg-amber-400 hover:bg-yellow-300 text-black font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-md uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>GET OFFER</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="text-[10px] text-neutral-500">
          🔒 No spam ever. Unsubscribe with one click anytime.
        </div>

      </div>
    </section>
  );
};
