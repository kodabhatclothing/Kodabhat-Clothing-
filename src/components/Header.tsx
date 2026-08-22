import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, Flame, Sparkles, ChevronRight, Code } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenComboBuilder: () => void;
  onOpenBloggerModal?: () => void;
  onNavigateCategory: (category: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenAccount,
  onOpenComboBuilder,
  onOpenBloggerModal,
  onNavigateCategory,
  onScrollToSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', action: () => onScrollToSection('hero') },
    { label: 'SHOP', action: () => onScrollToSection('bestsellers') },
    { label: 'OVERSIZED T-SHIRTS', action: () => onNavigateCategory('oversized') },
    { label: 'NEW ARRIVALS', action: () => onNavigateCategory('new-arrivals') },
    { label: 'BESTSELLERS', action: () => onNavigateCategory('bestsellers'), highlight: true },
    { 
      label: 'COMBOS (BUY 2 @ ₹999)', 
      action: onOpenComboBuilder, 
      isCombo: true 
    },
    { label: 'SALE', action: () => onScrollToSection('bestsellers'), badge: '40% OFF' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-30 w-full transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-200 py-3'
            : 'bg-white border-b border-neutral-150 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Mobile Left: Hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 -ml-1.5 text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              id="mobile-search-btn"
              onClick={onOpenSearch}
              className="p-1.5 text-neutral-800 hover:bg-neutral-100 rounded-md transition-colors"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('hero');
              }}
              className="flex items-center gap-2 group text-left"
            >
              <div className="bg-black text-white w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center font-extrabold text-sm sm:text-base tracking-tighter rounded-sm">
                KC
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg sm:text-2xl tracking-tighter text-black uppercase leading-none">
                  KODABHAT CLOTHING
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-neutral-500 uppercase font-semibold">
                  180 GSM STREETWEAR
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 text-[13px] font-bold tracking-wider">
              {navLinks.map((item, idx) => (
                <button
                  key={idx}
                  onClick={item.action}
                  className={`relative py-1 uppercase transition-colors hover:text-black flex items-center gap-1.5 ${
                    item.isCombo
                      ? 'text-black bg-amber-100/90 text-amber-950 px-2.5 py-1 rounded-sm border border-amber-300 font-extrabold'
                      : item.highlight
                      ? 'text-black font-extrabold'
                      : 'text-neutral-700 font-bold'
                  }`}
                >
                  {item.isCombo && <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />}
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] bg-red-600 text-white font-extrabold px-1.5 py-0.2 rounded-xs uppercase tracking-tighter">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Right Utilities (Search, Wishlist, Account, Cart, Blogger HTML button) */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Blogger HTML Code Button */}
            {onOpenBloggerModal && (
              <button
                onClick={onOpenBloggerModal}
                className="hidden md:flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-black px-3 py-1.5 rounded-md text-xs font-black uppercase tracking-wider transition-all shadow-xs"
                title="Blogger.com HTML Code"
              >
                <Code className="w-3.5 h-3.5" />
                <span>BLOGGER HTML</span>
              </button>
            )}

            {/* Desktop Search Button */}
            <button
              id="desktop-search-btn"
              onClick={onOpenSearch}
              className="hidden lg:flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
            >
              <Search className="w-3.5 h-3.5 text-neutral-500" />
              <span>Search 180 GSM tees...</span>
              <kbd className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-neutral-300 text-neutral-400">
                ⌘K
              </kbd>
            </button>

            {/* Desktop Wishlist */}
            <button
              id="header-wishlist-btn"
              onClick={onOpenWishlist}
              className="relative p-2 text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-full transition-colors"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Desktop Account / Orders */}
            <button
              id="header-account-btn"
              onClick={onOpenAccount}
              className="hidden sm:flex p-2 text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-full transition-colors"
              title="Account & Orders"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Cart Button */}
            <button
              id="header-cart-btn"
              onClick={onOpenCart}
              className="relative flex items-center gap-2 bg-black hover:bg-neutral-800 text-white px-3 sm:px-4 py-2 rounded-md font-bold text-xs tracking-wider transition-all transform active:scale-95 shadow-sm"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden xs:inline">BAG</span>
              <span className="bg-amber-400 text-black font-extrabold text-[11px] w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            <div className="p-4 border-b border-neutral-200 flex items-center justify-between bg-black text-white">
              <div className="flex items-center gap-2">
                <div className="bg-white text-black font-black text-xs px-2 py-1 rounded-xs">KC</div>
                <span className="font-display font-black text-lg tracking-tight uppercase">KODABHAT CLOTHING</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-white/80 hover:text-white rounded"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Special Promo Mobile Banner */}
            <div 
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenComboBuilder();
              }}
              className="bg-amber-400 p-3 text-black text-xs font-bold flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 fill-black" />
                <div>
                  <div className="font-extrabold">BUY 2 FOR ₹999</div>
                  <div className="text-[10px] text-neutral-800">Mix & Match Any 2 Designs</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4" />
            </div>

            {/* Blogger HTML Mobile Quick Button */}
            {onOpenBloggerModal && (
              <div className="p-3 bg-neutral-900 text-white">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBloggerModal();
                  }}
                  className="w-full bg-amber-400 text-black py-2.5 px-3 rounded text-xs font-black uppercase flex items-center justify-center gap-2"
                >
                  <Code className="w-4 h-4" />
                  <span>GET BLOGGER.COM HTML CODE</span>
                </button>
              </div>
            )}

            {/* Menu Links */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 text-sm font-bold uppercase tracking-wider">
              {navLinks.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    item.action();
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left py-3 px-3 rounded-md flex items-center justify-between border-b border-neutral-100 ${
                    item.isCombo ? 'bg-amber-50 text-amber-900 border-amber-200' : 'text-neutral-800'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.isCombo && <Flame className="w-4 h-4 text-amber-500" />}
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                </button>
              ))}

              <div className="pt-4 space-y-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenWishlist();
                  }}
                  className="w-full text-left py-2.5 px-3 rounded-md flex items-center justify-between text-neutral-700 font-semibold text-xs"
                >
                  <span className="flex items-center gap-2">
                    <Heart className="w-4 h-4" /> Wishlist ({wishlistCount})
                  </span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAccount();
                  }}
                  className="w-full text-left py-2.5 px-3 rounded-md flex items-center justify-between text-neutral-700 font-semibold text-xs"
                >
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4" /> Track Order & Account
                  </span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                </button>
              </div>
            </div>

            {/* Bottom Support Info */}
            <div className="p-4 bg-neutral-50 border-t border-neutral-200 text-xs text-neutral-600">
              <div className="font-bold text-neutral-900 mb-1">🚚 100% Free Shipping & COD</div>
              <div>Pamgarh, Janjgir-Champa, Chhattisgarh</div>
              <div className="text-[11px] text-neutral-500 mt-1">Need help? WhatsApp +91 99261 07490</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
