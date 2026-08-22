import React, { useState, useEffect } from 'react';
import { Product, CartItem, Order } from './types';
import { PRODUCTS } from './data/products';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategorySlider } from './components/CategorySlider';
import { TrustBar } from './components/TrustBar';
import { BestsellersGrid } from './components/BestsellersGrid';
import { ComboOfferBanner } from './components/ComboOfferBanner';
import { ComboBuilderModal } from './components/ComboBuilderModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { BloggerExportModal } from './components/BloggerExportModal';
import { ReviewsSection } from './components/ReviewsSection';
import { InstagramSection } from './components/InstagramSection';
import { FirstOrderOffer } from './components/FirstOrderOffer';
import { Footer } from './components/Footer';
import { StickyMobileBottomBar } from './components/StickyMobileBottomBar';
import { Check, Flame } from 'lucide-react';

export default function App() {
  // Products
  const [products] = useState<Product[]>(PRODUCTS);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Cart State (Persisted in localStorage)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('kc_cart_items') || localStorage.getItem('nd_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kc_wishlist_ids') || localStorage.getItem('nd_wishlist_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return ['noir-core-black', 'cyber-acid-graphic'];
    }
  });

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('kc_orders') || localStorage.getItem('nd_orders');
      if (saved) return JSON.parse(saved);
      // default mock seed order for instant tracking test
      return [
        {
          id: 'KC-582910',
          items: [
            {
              id: 'seed-1',
              productId: 'noir-core-black',
              product: PRODUCTS[0],
              size: 'L',
              color: 'Pitch Black',
              quantity: 1,
            },
            {
              id: 'seed-2',
              productId: 'cyber-acid-graphic',
              product: PRODUCTS[1],
              size: 'L',
              color: 'Charcoal Black',
              quantity: 1,
            },
          ],
          subtotal: 1198,
          comboDiscount: 199,
          couponDiscount: 0,
          total: 999,
          paymentMethod: 'cod',
          address: {
            fullName: 'Aman Lifestyle',
            phone: '9876543210',
            email: 'amanlifestyle66@gmail.com',
            pincode: '110001',
            addressLine: 'House 24, Connaught Place Outer Circle',
            city: 'New Delhi',
            state: 'Delhi',
          },
          status: 'In Transit',
          createdAt: 'Aug 21, 2026',
          estimatedDelivery: 'Aug 24, 2026',
          trackingNumber: 'DEL992019482',
          carrier: 'Delhivery Express',
        },
      ];
    } catch {
      return [];
    }
  });

  // Modals & Drawers States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isComboBuilderOpen, setIsComboBuilderOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isBloggerModalOpen, setIsBloggerModalOpen] = useState(false);

  // Coupon state for checkout
  const [appliedCouponCode, setAppliedCouponCode] = useState('');
  const [appliedCouponDiscount, setAppliedCouponDiscount] = useState(0);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<{ text: string; icon?: React.ReactNode } | null>(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('kc_cart_items', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('kc_wishlist_ids', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem('kc_orders', JSON.stringify(orders));
  }, [orders]);

  const showToast = (text: string, icon?: React.ReactNode) => {
    setToastMessage({ text, icon });
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Cart operations
  const handleAddToCart = (product: Product, size: 'S' | 'M' | 'L' | 'XL' | 'XXL', qty = 1) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += qty;
        return updated;
      } else {
        const newItem: CartItem = {
          id: `${product.id}-${size}-${Date.now()}`,
          productId: product.id,
          product,
          size,
          color: product.color,
          quantity: qty,
        };
        return [...prev, newItem];
      }
    });

    showToast(`Added ${product.name.slice(0, 20)}... (${size}) to bag`, <Check className="w-4 h-4 text-emerald-400" />);
  };

  // Add 2-Tee Combo to Cart directly
  const handleAddComboToCart = (
    item1: { product: Product; size: 'S' | 'M' | 'L' | 'XL' | 'XXL' },
    item2: { product: Product; size: 'S' | 'M' | 'L' | 'XL' | 'XXL' }
  ) => {
    const comboGroupId = 'combo-' + Date.now();
    const cartItem1: CartItem = {
      id: `${item1.product.id}-${item1.size}-${Date.now()}-1`,
      productId: item1.product.id,
      product: item1.product,
      size: item1.size,
      color: item1.product.color,
      quantity: 1,
      isComboItem: true,
      comboGroupId,
    };

    const cartItem2: CartItem = {
      id: `${item2.product.id}-${item2.size}-${Date.now()}-2`,
      productId: item2.product.id,
      product: item2.product,
      size: item2.size,
      color: item2.product.color,
      quantity: 1,
      isComboItem: true,
      comboGroupId,
    };

    setCartItems((prev) => [...prev, cartItem1, cartItem2]);
    setIsCartOpen(true);
    showToast('🔥 BUY 2 @ ₹999 Combo Added to Bag!', <Flame className="w-4 h-4 fill-amber-400 text-amber-400" />);
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((it) => (it.id === cartItemId ? { ...it, quantity: newQty } : it))
    );
  };

  const handleRemoveFromCart = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((it) => it.id !== cartItemId));
  };

  // Wishlist toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) {
        showToast(`Removed from wishlist`);
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Added ${product.name.slice(0, 20)}... to wishlist`);
        return [...prev, product.id];
      }
    });
  };

  // Product detail view
  const handleOpenProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  // Buy Now immediate flow
  const handleBuyNow = (product: Product, size: 'S' | 'M' | 'L' | 'XL' | 'XXL', quantity: number) => {
    handleAddToCart(product, size, quantity);
    setIsDetailOpen(false);
    setIsCheckoutOpen(true);
  };

  // Order Placed
  const handleOrderPlaced = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    showToast(`Order ${newOrder.id} placed successfully!`);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));
  const cartItemTotalCount = cartItems.reduce((acc, it) => acc + it.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F7] text-[#050505]">
      
      {/* 1. TOP ANNOUNCEMENT BAR (Black thin bar with BUY 2 @ ₹999 highlight) */}
      <AnnouncementBar onOpenComboBuilder={() => setIsComboBuilderOpen(true)} />

      {/* 2. STICKY HEADER */}
      <Header
        cartCount={cartItemTotalCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsTrackingOpen(true)}
        onOpenComboBuilder={() => setIsComboBuilderOpen(true)}
        onOpenBloggerModal={() => setIsBloggerModalOpen(true)}
        onNavigateCategory={(cat) => {
          setActiveFilter(cat);
          scrollToSection('bestsellers');
        }}
        onScrollToSection={scrollToSection}
      />

      {/* MAIN CONTENT SECTIONS */}
      <main className="flex-1">
        {/* 3. HERO BANNER */}
        <HeroSection
          onShopNow={() => scrollToSection('bestsellers')}
          onExploreCollection={() => scrollToSection('bestsellers')}
          onOpenComboOffer={() => setIsComboBuilderOpen(true)}
        />

        {/* 4. SHOP BY CATEGORY (Circular items) */}
        <CategorySlider
          activeCategory={activeFilter}
          onSelectCategory={(catId) => {
            setActiveFilter(catId);
            scrollToSection('bestsellers');
          }}
        />

        {/* 5. TRUST / USP BAR */}
        <TrustBar />

        {/* 6. BESTSELLERS PRODUCT GRID */}
        <BestsellersGrid
          products={products}
          activeFilter={activeFilter}
          onFilterChange={(f) => setActiveFilter(f)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onOpenProductDetail={handleOpenProductDetail}
          onAddToCart={(p, size) => handleAddToCart(p, size, 1)}
          onOpenComboBuilder={() => setIsComboBuilderOpen(true)}
        />

        {/* 7. MAIN COMBO OFFER BANNER (🔥 BUY 2 @ ₹999 Prominent Black Banner) */}
        <ComboOfferBanner onOpenComboBuilder={() => setIsComboBuilderOpen(true)} />

        {/* 8. SOCIAL PROOF / CUSTOMER REVIEWS */}
        <ReviewsSection />

        {/* 9. INSTAGRAM LIFESTYLE SECTION (6 Original images) */}
        <InstagramSection />

        {/* 10. FIRST ORDER ₹50 OFF NEWSLETTER */}
        <FirstOrderOffer
          onCouponClaimed={(code) => {
            setAppliedCouponCode(code);
            setAppliedCouponDiscount(50);
            showToast(`Coupon code ${code} unlocked!`);
          }}
        />
      </main>

      {/* 11. FOOTER (Black footer with UPI, Visa, COD badges, WhatsApp) */}
      <Footer
        onOpenTracking={() => setIsTrackingOpen(true)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        onOpenComboBuilder={() => setIsComboBuilderOpen(true)}
        onOpenBloggerModal={() => setIsBloggerModalOpen(true)}
        onNavigateCategory={(cat) => {
          setActiveFilter(cat);
          scrollToSection('bestsellers');
        }}
        onScrollToSection={scrollToSection}
      />

      {/* 12. STICKY MOBILE BOTTOM BAR */}
      <StickyMobileBottomBar
        cartCount={cartItemTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenComboBuilder={() => setIsComboBuilderOpen(true)}
      />

      {/* MODALS & DRAWERS */}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        onOpenComboBuilder={() => {
          setIsDetailOpen(false);
          setIsComboBuilderOpen(true);
        }}
      />

      {/* Combo Builder Modal (Build 2-Tee Combo for ₹999) */}
      <ComboBuilderModal
        isOpen={isComboBuilderOpen}
        onClose={() => setIsComboBuilderOpen(false)}
        products={products}
        onAddComboToCart={handleAddComboToCart}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onOpenCheckout={(coupon, discount) => {
          setAppliedCouponCode(coupon);
          setAppliedCouponDiscount(discount);
          setIsCheckoutOpen(true);
        }}
        onOpenComboBuilder={() => {
          setIsCartOpen(false);
          setIsComboBuilderOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        couponCode={appliedCouponCode}
        couponDiscount={appliedCouponDiscount}
        onOrderPlaced={handleOrderPlaced}
        onClearCart={() => setCartItems([])}
      />

      {/* Order Tracking Modal */}
      <OrderTrackingModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
        orders={orders}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={(id) => setWishlistIds((prev) => prev.filter((i) => i !== id))}
        onAddToCart={(p, size) => handleAddToCart(p, size, 1)}
        onOpenComboBuilder={() => {
          setIsWishlistOpen(false);
          setIsComboBuilderOpen(true);
        }}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={handleOpenProductDetail}
        onOpenComboBuilder={() => {
          setIsSearchOpen(false);
          setIsComboBuilderOpen(true);
        }}
      />

      {/* Blogger Export Modal */}
      <BloggerExportModal
        isOpen={isBloggerModalOpen}
        onClose={() => setIsBloggerModalOpen(false)}
      />

      {/* Interactive Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 right-4 sm:right-6 z-50 bg-black/95 text-white px-4 py-3 rounded-lg shadow-2xl border border-neutral-700 flex items-center gap-2.5 text-xs font-bold animate-in slide-in-from-top-4 duration-150">
          {toastMessage.icon || <Check className="w-4 h-4 text-emerald-400" />}
          <span>{toastMessage.text}</span>
        </div>
      )}

    </div>
  );
}
