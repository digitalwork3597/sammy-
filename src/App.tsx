import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedCollections } from './components/FeaturedCollections';
import { BestSellers } from './components/BestSellers';
import { NewArrivals } from './components/NewArrivals';
import { WhyChooseTurado } from './components/WhyChooseTurado';
import { LuxuryExperience } from './components/LuxuryExperience';
import { SpecialOfferBanner } from './components/SpecialOfferBanner';
import { WatchCard } from './components/WatchCard';
import { WatchDetailModal } from './components/WatchDetailModal';
import { WatchCustomizer } from './components/WatchCustomizer';
import { AiConcierge } from './components/AiConcierge';
import { WristScaleVisualizer } from './components/WristScaleVisualizer';
import { Testimonials } from './components/Testimonials';
import { AnimatedStats } from './components/AnimatedStats';
import { FaqAccordion } from './components/FaqAccordion';
import { Newsletter } from './components/Newsletter';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { ClassicWatchesPage } from './components/ClassicWatchesPage';
import { LuxuryWatchesPage } from './components/LuxuryWatchesPage';
import { SportsWatchesPage } from './components/SportsWatchesPage';
import { SmartWatchesPage } from './components/SmartWatchesPage';
import { CategoriesPage } from './components/CategoriesPage';
import { AllWatchesPage } from './components/AllWatchesPage';
import { OffersPage } from './components/OffersPage';
import { StoresModal } from './components/StoresModal';
import { ContactModal } from './components/ContactModal';
import { AccountModal } from './components/AccountModal';
import { FilterDrawer, FilterState, DEFAULT_FILTERS } from './components/FilterDrawer';
import { TuradoWatchImage } from './components/TuradoWatchImage';

import { WATCHES, INITIAL_REVIEWS } from './data/watches';
import { CLASSIC_WATCHES_LIST } from './data/classicWatches';
import { LUXURY_WATCHES_LIST } from './data/luxuryWatches';
import { SPORTS_WATCHES_LIST } from './data/sportsWatches';
import { SMART_WATCHES_LIST } from './data/smartWatches';
import { Watch, CartItem, Review } from './types';
import { Search, Sparkles, X, SlidersHorizontal } from 'lucide-react';

export default function App() {
  // Routing State
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Cart & Wishlist with localStorage Persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('turado_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Watch[]>(() => {
    try {
      const saved = localStorage.getItem('turado_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'new-arrivals'>('featured');

  // Modals & Drawers
  const [selectedWatchForDetail, setSelectedWatchForDetail] = useState<Watch | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isStoresOpen, setIsStoresOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);
  const [drawerFilters, setDrawerFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [appliedDiscountAmount, setAppliedDiscountAmount] = useState<number>(0);

  // Sync cart & wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('turado_cart', JSON.stringify(cartItems));
    } catch (err) {
      console.error('Failed to save cart to localStorage', err);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('turado_wishlist', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Failed to save wishlist to localStorage', err);
    }
  }, [wishlist]);

  // Combined Catalog
  const allCatalogWatches = useMemo(() => {
    const map = new Map<string, Watch>();
    // Add luxury watches first to preserve TURADO Emerald Prestige at position 1
    LUXURY_WATCHES_LIST.forEach((w) => map.set(w.id, w));
    WATCHES.forEach((w) => {
      if (!map.has(w.id)) map.set(w.id, w);
    });
    CLASSIC_WATCHES_LIST.forEach((w) => {
      if (!map.has(w.id)) map.set(w.id, w);
    });
    SPORTS_WATCHES_LIST.forEach((w) => {
      if (!map.has(w.id)) map.set(w.id, w);
    });
    SMART_WATCHES_LIST.forEach((w) => {
      if (!map.has(w.id)) map.set(w.id, w);
    });
    return Array.from(map.values());
  }, []);

  const categories = [
    'All',
    'Luxe',
    'Classic',
    'Sports',
    'Smart',
    'New Arrivals',
  ];

  // Active Filter Count for Drawer
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (drawerFilters.category !== 'All') count++;
    if (drawerFilters.maxPrice < 200000) count++;
    if (drawerFilters.strap !== 'All') count++;
    if (drawerFilters.material !== 'All') count++;
    if (drawerFilters.dialColor !== 'All') count++;
    if (drawerFilters.movement !== 'All') count++;
    if (drawerFilters.availabilityOnly) count++;
    if (drawerFilters.isNewArrivalOnly) count++;
    if (drawerFilters.isBestSellerOnly) count++;
    return count;
  }, [drawerFilters]);

  // Filtered & Sorted Watches for Homepage
  const filteredWatches = useMemo(() => {
    return allCatalogWatches.filter((watch) => {
      // Category Tab Filter
      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : selectedCategory === 'Luxe' || selectedCategory === 'Luxury Watches'
          ? watch.category.includes('Luxury') || (watch as any).filterCategory?.includes('Luxury')
          : selectedCategory === 'Classic' || selectedCategory === 'Classic Watches'
          ? watch.category.includes('Classic') || (watch as any).filterCategory?.includes('Classic')
          : selectedCategory === 'Sports' || selectedCategory === 'Sports Watches'
          ? watch.category.includes('Sports') || (watch as any).filterCategory?.includes('Sports')
          : selectedCategory === 'Smart' || selectedCategory === 'Smart Watches'
          ? watch.category.includes('Smart') || (watch as any).filterCategory?.includes('Smart')
          : selectedCategory === 'New Arrivals'
          ? watch.isNewArrival || watch.discountBadge?.toUpperCase().includes('NEW')
          : watch.category === selectedCategory;

      // Inline Header / Global Search Query
      const matchesSearch =
        searchQuery.trim() === '' ||
        watch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.movement.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.strap.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Drawer Filters
      if (drawerFilters.category !== 'All' && !watch.category.includes(drawerFilters.category)) {
        return false;
      }
      if (watch.price > drawerFilters.maxPrice) {
        return false;
      }
      if (drawerFilters.strap !== 'All' && !watch.strap.toLowerCase().includes(drawerFilters.strap.toLowerCase())) {
        return false;
      }
      if (drawerFilters.material !== 'All' && !watch.material.toLowerCase().includes(drawerFilters.material.toLowerCase())) {
        return false;
      }
      if (drawerFilters.movement !== 'All' && !watch.movement.toLowerCase().includes(drawerFilters.movement.toLowerCase())) {
        return false;
      }

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'new-arrivals') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [allCatalogWatches, selectedCategory, searchQuery, sortBy, drawerFilters]);

  // Search Modal Results Across Entire Catalog
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return allCatalogWatches;
    const q = searchQuery.toLowerCase();
    return allCatalogWatches.filter((watch) => {
      const filterCat = (watch as any).filterCategory || '';
      return (
        watch.name.toLowerCase().includes(q) ||
        watch.category.toLowerCase().includes(q) ||
        watch.strap.toLowerCase().includes(q) ||
        watch.material.toLowerCase().includes(q) ||
        watch.movement.toLowerCase().includes(q) ||
        watch.tagline.toLowerCase().includes(q) ||
        filterCat.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, allCatalogWatches]);

  // Cart Handlers
  const handleAddToCart = (watch: Watch, engravingText?: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.watch.id === watch.id && item.engravingText === engravingText
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [...prev, { watch, quantity: 1, engravingText }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  // Wishlist Handlers
  const handleToggleWishlist = (watch: Watch) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.id === watch.id);
      if (exists) {
        return prev.filter((w) => w.id !== watch.id);
      }
      return [...prev, watch];
    });
  };

  // Select watch by ID or Name
  const handleSelectWatchById = (watchId: string) => {
    const found = allCatalogWatches.find((w) => w.id === watchId);
    if (found) {
      setSelectedWatchForDetail(found);
    }
  };

  const handleSelectWatchByName = (name: string) => {
    const found = allCatalogWatches.find(
      (w) => w.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(w.name.toLowerCase())
    );
    if (found) {
      setSelectedWatchForDetail(found);
    } else {
      setSelectedWatchForDetail(allCatalogWatches[0]);
    }
  };

  // Total items in cart
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* Redesigned Two-Level Luxury Navigation Bar */}
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenConcierge={() => setIsConciergeOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenStores={() => setIsStoresOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentPath={currentPath}
        onNavigateHome={() => navigateTo('/')}
        onNavigateTo={(path) => navigateTo(path)}
      />

      {/* Main Content Router */}
      {currentPath === '/all-watches' ? (
        <AllWatchesPage
          watches={allCatalogWatches}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(w) => setSelectedWatchForDetail(w)}
          onNavigateHome={() => navigateTo('/')}
        />
      ) : currentPath === '/offers' ? (
        <OffersPage
          watches={allCatalogWatches}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(w) => setSelectedWatchForDetail(w)}
          onNavigateHome={() => navigateTo('/')}
        />
      ) : currentPath === '/categories' ? (
        <CategoriesPage
          allWatches={allCatalogWatches}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(w) => setSelectedWatchForDetail(w)}
          onNavigateHome={() => navigateTo('/')}
          onOpenConcierge={() => setIsConciergeOpen(true)}
        />
      ) : currentPath === '/classic-watches' ? (
        <ClassicWatchesPage
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(w) => setSelectedWatchForDetail(w)}
          onNavigateHome={() => navigateTo('/')}
        />
      ) : currentPath === '/luxury-watches' ? (
        <LuxuryWatchesPage
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(w) => setSelectedWatchForDetail(w)}
          onNavigateHome={() => navigateTo('/')}
        />
      ) : currentPath === '/sports-watches' ? (
        <SportsWatchesPage
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(w) => setSelectedWatchForDetail(w)}
          onNavigateHome={() => navigateTo('/')}
        />
      ) : currentPath === '/smart-watches' ? (
        <SmartWatchesPage
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(w) => setSelectedWatchForDetail(w)}
          onNavigateHome={() => navigateTo('/')}
        />
      ) : (
        <>
          {/* Hero Section */}
          <Hero
            onOpenConcierge={() => setIsConciergeOpen(true)}
            onSelectWatch={handleSelectWatchById}
            onAddToCart={handleAddToCart}
          />

          {/* Featured Collections Section */}
          <FeaturedCollections
            onSelectCategory={(cat) => {
              if (cat === 'Classic Watches') {
                navigateTo('/classic-watches');
              } else if (cat === 'Luxury Watches') {
                navigateTo('/luxury-watches');
              } else if (cat === 'Sports Watches') {
                navigateTo('/sports-watches');
              } else if (cat === 'Smart Watches') {
                navigateTo('/smart-watches');
              } else {
                setSelectedCategory(cat);
              }
            }}
            onNavigateToClassic={() => navigateTo('/classic-watches')}
            onNavigateTo={(path) => navigateTo(path)}
          />

          {/* New Arrivals Section */}
          <NewArrivals
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onQuickView={(w) => setSelectedWatchForDetail(w)}
            allWatches={allCatalogWatches}
          />

          {/* Best Sellers Section */}
          <BestSellers
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onQuickView={(w) => setSelectedWatchForDetail(w)}
          />

          {/* Full Catalog Grid with Reference Image Collection Toolbar */}
          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 text-left border-t border-[#D4AF37]/10">
            <div className="text-center max-w-xl mx-auto mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>TURADO Grand Catalogue</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-2">
                Explore All Timepieces
              </h2>
              <p className="text-neutral-300 text-xs font-light">
                Discover mastercrafted luxury, classic chronometers, and smart precision timepieces.
              </p>
            </div>

            {/* REFERENCE TOOLBAR LAYOUT */}
            <div className="bg-[#181818] border border-white/15 rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
              
              {/* Left: Filters Button + Bestsellers Sort Selector */}
              <div className="flex items-center gap-3 w-full md:w-auto">
                <button
                  onClick={() => setIsFilterDrawerOpen(true)}
                  className="px-4 py-2 bg-[#111111] border border-white/20 hover:border-[#D4AF37] text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all hover:bg-black"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Filters</span>
                  <span className="bg-[#D4AF37] text-black font-extrabold text-[10px] px-2 py-0.2 rounded-full">
                    {activeFilterCount}
                  </span>
                </button>

                <div className="flex items-center gap-1 bg-[#111111] border border-white/20 rounded-xl px-3 py-2 text-xs text-white">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-transparent text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="featured" className="bg-neutral-900 text-white">Bestsellers / Featured</option>
                    <option value="new-arrivals" className="bg-neutral-900 text-white">New Arrivals</option>
                    <option value="price-asc" className="bg-neutral-900 text-white">Price: Low to High</option>
                    <option value="price-desc" className="bg-neutral-900 text-white">Price: High to Low</option>
                    <option value="rating" className="bg-neutral-900 text-white">Highest Rated</option>
                  </select>
                </div>
              </div>

              {/* Center: Category Switcher Pills */}
              <div className="flex items-center bg-black/60 border border-white/10 p-1 rounded-xl overflow-x-auto max-w-full">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-[#004D40] text-white shadow-md'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Right: Dynamic Product Counter */}
              <div className="text-xs font-mono tracking-widest text-neutral-300 font-semibold uppercase">
                {filteredWatches.length} OUT OF {allCatalogWatches.length} PRODUCTS
              </div>

            </div>

            {/* Product Grid (4 columns on desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredWatches.map((watch) => (
                <WatchCard
                  key={watch.id}
                  watch={watch}
                  isWishlisted={wishlist.some((w) => w.id === watch.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={(w) => handleAddToCart(w)}
                  onQuickView={(w) => setSelectedWatchForDetail(w)}
                />
              ))}
            </div>
          </section>

          {/* Why Choose TURADO (Features Section) */}
          <WhyChooseTurado />

          {/* Luxury Experience Section */}
          <LuxuryExperience />

          {/* Special Offer Banner (30% OFF) */}
          <SpecialOfferBanner />

          {/* Bespoke Studio Customizer */}
          <WatchCustomizer
            onAddCustomToCart={(customWatch, engraving) => {
              handleAddToCart(customWatch, engraving);
            }}
          />

          {/* Wrist Fit Visualizer */}
          <WristScaleVisualizer />

          {/* Testimonials */}
          <Testimonials
            reviews={reviews}
            onAddReview={(newRev) => setReviews([newRev, ...reviews])}
          />

          {/* Animated Statistics */}
          <AnimatedStats />

          {/* FAQ Accordion */}
          <FaqAccordion />

          {/* Newsletter */}
          <Newsletter />
        </>
      )}

      {/* Footer */}
      <Footer onNavigateTo={(path) => navigateTo(path)} />

      {/* Modals & Drawers */}
      <WatchDetailModal
        watch={selectedWatchForDetail}
        onClose={() => setSelectedWatchForDetail(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={selectedWatchForDetail ? wishlist.some((w) => w.id === selectedWatchForDetail.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <AiConcierge
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
        onSelectWatchByName={handleSelectWatchByName}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={(discount) => {
          setAppliedDiscountAmount(discount);
          setIsCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        discountAmount={appliedDiscountAmount}
        onClearCart={() => setCartItems([])}
      />

      <StoresModal
        isOpen={isStoresOpen}
        onClose={() => setIsStoresOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <FilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={drawerFilters}
        onApplyFilters={(newFilters) => setDrawerFilters(newFilters)}
        onResetFilters={() => setDrawerFilters(DEFAULT_FILTERS)}
        totalResultsCount={filteredWatches.length}
      />

      {/* Search Overlay Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-xl bg-[#1C1C1C] border border-[#D4AF37]/40 rounded-2xl p-4 shadow-2xl text-left space-y-4">
            
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 flex-1">
                <Search className="w-5 h-5 text-[#D4AF37]" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search by watch name, category, movement, strap material..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-neutral-500"
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Results */}
            <div className="max-h-72 overflow-y-auto space-y-2">
              {searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs text-neutral-400">
                  No matching timepieces found for "{searchQuery}".
                </div>
              ) : (
                searchResults.slice(0, 8).map((watch) => (
                  <div
                    key={watch.id}
                    onClick={() => {
                      setSelectedWatchForDetail(watch);
                      setIsSearchOpen(false);
                    }}
                    className="p-3 bg-black rounded-xl border border-white/10 hover:border-[#D4AF37]/50 flex justify-between items-center cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <TuradoWatchImage
                        src={watch.image}
                        alt={watch.name}
                        className="w-12 h-12 object-cover rounded-lg bg-neutral-900 shrink-0 overflow-hidden"
                        containerClassName="relative w-12 h-12 rounded-lg bg-neutral-900 shrink-0 overflow-hidden"
                      />
                      <div>
                        <span className="font-serif font-bold text-xs text-white block">{watch.name}</span>
                        <span className="text-[10px] text-[#D4AF37]">
                          {watch.category} • Strap: {watch.strap}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-serif text-[#D4AF37] font-bold">
                      ₹{watch.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
