import React from 'react';
import { 
  Instagram, Facebook, Youtube, MessageCircle, Mail, Phone, Clock, 
  MapPin, ShieldCheck, Truck, RotateCcw, Flame, ArrowUp 
} from 'lucide-react';

interface FooterProps {
  onOpenTracking: () => void;
  onOpenSizeGuide: () => void;
  onOpenComboBuilder: () => void;
  onOpenBloggerModal?: () => void;
  onNavigateCategory: (category: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenTracking,
  onOpenSizeGuide,
  onOpenComboBuilder,
  onOpenBloggerModal,
  onNavigateCategory,
  onScrollToSection,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="w-full bg-[#050505] text-neutral-300 pt-16 pb-12 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Top Row: Brand & Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
            
            {/* 1. Brand Section */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-white text-black font-black text-xs w-7 h-7 flex items-center justify-center rounded-xs">
                  KC
                </div>
                <span className="font-display font-black text-xl text-white tracking-tight uppercase">
                  KODABHAT CLOTHING
                </span>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 font-medium leading-relaxed max-w-sm">
                Authentic Indian streetwear by Kodabhat Clothing crafted with heavyweight 180 GSM super-combed cotton. Built for the modern underground generation that demands pure structure, breathable comfort, and effortless boxy drapes.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://instagram.com/kodabhatclothing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-white hover:text-black flex items-center justify-center text-white transition-colors"
                  aria-label="Instagram @kodabhatclothing"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919926107490"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-white hover:text-black flex items-center justify-center text-white transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="mailto:kodabhatclothing@gmail.com"
                  className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-white hover:text-black flex items-center justify-center text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* 2. SHOP Links */}
            <div className="space-y-3">
              <h4 className="font-display font-bold text-xs sm:text-sm text-white uppercase tracking-wider">
                SHOP
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-neutral-400">
                <li>
                  <button onClick={() => onScrollToSection('bestsellers')} className="hover:text-white transition-colors">
                    All Products
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigateCategory('oversized')} className="hover:text-white transition-colors">
                    Oversized T-Shirts
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigateCategory('new-arrivals')} className="hover:text-white transition-colors">
                    New Arrivals
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigateCategory('bestsellers')} className="hover:text-white transition-colors">
                    Bestsellers
                  </button>
                </li>
                <li>
                  <button onClick={onOpenComboBuilder} className="hover:text-amber-400 text-amber-300 flex items-center gap-1">
                    <Flame className="w-3 h-3 fill-amber-400" /> Combo Offers (₹999)
                  </button>
                </li>
              </ul>
            </div>

            {/* 3. HELP & POLICIES */}
            <div className="space-y-3">
              <h4 className="font-display font-bold text-xs sm:text-sm text-white uppercase tracking-wider">
                HELP & SUPPORT
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-neutral-400">
                <li>
                  <button onClick={onOpenTracking} className="hover:text-white font-bold text-neutral-200">
                    🚚 Track Order
                  </button>
                </li>
                {onOpenBloggerModal && (
                  <li>
                    <button onClick={onOpenBloggerModal} className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1">
                      💻 Blogger.com HTML Code
                    </button>
                  </li>
                )}
                <li>
                  <button onClick={onOpenSizeGuide} className="hover:text-white">
                    📏 Size Guide & Fit
                  </button>
                </li>
                <li>
                  <a href="#hero" className="hover:text-white">
                    Shipping Policy (24h Dispatch)
                  </a>
                </li>
                <li>
                  <a href="#hero" className="hover:text-white">
                    7 Days Returns & Exchange
                  </a>
                </li>
                <li>
                  <a href="#hero" className="hover:text-white">
                    FAQs & Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* 4. CONTACT & HOURS */}
            <div className="space-y-3">
              <h4 className="font-display font-bold text-xs sm:text-sm text-white uppercase tracking-wider">
                CONTACT US
              </h4>
              <div className="space-y-2.5 text-xs text-neutral-400 font-medium">
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <a href="mailto:kodabhatclothing@gmail.com" className="hover:text-white transition-colors">
                    kodabhatclothing@gmail.com
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <a href="https://wa.me/919926107490" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    WhatsApp: +91 99261 07490
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <Instagram className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                  <a href="https://instagram.com/kodabhatclothing" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Instagram: @kodabhatclothing
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                  <span>Pamgarh, Janjgir-Champa, Chhattisgarh, India</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                  <span>Mon – Sat: 10:00 AM – 7:00 PM IST</span>
                </div>
              </div>
            </div>

          </div>

          {/* Middle Row: Payment Badges */}
          <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% SECURE INDIAN PAYMENTS ACCEPTED:</span>
            </div>

            {/* Payment Method Badges */}
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase">
              <span className="bg-neutral-900 border border-neutral-700 text-neutral-200 px-2.5 py-1 rounded">
                ⚡ UPI (GPay / PhonePe)
              </span>
              <span className="bg-neutral-900 border border-neutral-700 text-neutral-200 px-2.5 py-1 rounded">
                💳 VISA
              </span>
              <span className="bg-neutral-900 border border-neutral-700 text-neutral-200 px-2.5 py-1 rounded">
                💳 MASTERCARD
              </span>
              <span className="bg-neutral-900 border border-neutral-700 text-neutral-200 px-2.5 py-1 rounded">
                💳 RUPAY
              </span>
              <span className="bg-amber-400 text-black px-2.5 py-1 rounded font-black">
                💵 COD AVAILABLE
              </span>
            </div>
          </div>

          {/* Bottom Copyright & Back to Top */}
          <div className="border-t border-neutral-900 pt-6 flex items-center justify-between text-[11px] text-neutral-500 font-semibold">
            <div>
              © {new Date().getFullYear()} KODABHAT CLOTHING. ALL RIGHTS RESERVED.
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-white text-neutral-400 transition-colors"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </footer>

      {/* Floating WhatsApp Support Button at Bottom-Right */}
      <a
        href="https://wa.me/919926107490?text=Hi%20Kodabhat%20Clothing,%20I%20have%20a%20question%20about%20the%20180%20GSM%20Oversized%20Tees%20and%20Buy%202%20@%20₹999%20offer!"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 rounded-full shadow-2xl transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center group"
        aria-label="Chat with Kodabhat Clothing on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-xs font-black tracking-wide pl-0 group-hover:pl-2">
          CHAT WITH US
        </span>
      </a>
    </>
  );
};
