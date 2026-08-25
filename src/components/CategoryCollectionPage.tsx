import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Heart, 
  Eye, 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Truck,
  SlidersHorizontal,
  Search,
  ChevronRight
} from 'lucide-react';
import { Watch } from '../types';
import { TuradoWatchImage } from './TuradoWatchImage';
import { FilterDrawer, FilterState, DEFAULT_FILTERS } from './FilterDrawer';

interface CategoryCollectionPageProps {
  title: string;
  tagline: string;
  description: string;
  startingPrice: string;
  heroImage: string;
  filterCategories: readonly string[];
  watches: (Watch & { filterCategory?: string })[];
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onNavigateHome: () => void;
  onSelectCategory?: (cat: string) => void;
}

export const CategoryCollectionPage: React.FC<CategoryCollectionPageProps> = ({
  title,
  tagline,
  description,
  startingPrice,
  heroImage,
  filterCategories,
  watches,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigateHome,
  onSelectCategory,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All Watches');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'new-arrivals'>('featured');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [drawerFilters, setDrawerFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Compute Active Filter Count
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

  // Search & Filter & Sort Logic
  const filteredWatches = useMemo(() => {
    return watches
      .filter((watch) => {
        // Search Filter
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const matchName = watch.name.toLowerCase().includes(q);
          const matchDesc = watch.description.toLowerCase().includes(q);
          const matchMat = watch.material.toLowerCase().includes(q);
          const matchCat = watch.category.toLowerCase().includes(q);
          const matchStrap = watch.strap.toLowerCase().includes(q);
          if (!matchName && !matchDesc && !matchMat && !matchCat && !matchStrap) return false;
        }

        // Selected Category Pill Filter
        if (selectedFilter !== 'All Watches' && selectedFilter !== 'All') {
          if (watch.filterCategory && watch.filterCategory !== selectedFilter) {
            // Check if watch matches filter category
            if (!watch.category.includes(selectedFilter) && watch.filterCategory !== selectedFilter) {
              return false;
            }
          }
        }

        // Advanced Drawer Filters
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
        if (drawerFilters.dialColor !== 'All' && !(watch as any).dialColor?.toLowerCase().includes(drawerFilters.dialColor.toLowerCase())) {
          return false;
        }
        if (drawerFilters.movement !== 'All' && !watch.movement.toLowerCase().includes(drawerFilters.movement.toLowerCase())) {
          return false;
        }
        if (drawerFilters.isNewArrivalOnly && !watch.isNewArrival && !watch.discountBadge?.toUpperCase().includes('NEW')) {
          return false;
        }
        if (drawerFilters.isBestSellerOnly && !watch.isBestSeller && !watch.discountBadge?.toUpperCase().includes('BEST')) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'new-arrivals') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [watches, selectedFilter, searchQuery, sortBy, drawerFilters]);

  const scrollToGrid = () => {
    const gridEl = document.getElementById('collection-grid-section');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white pt-24 pb-20 animate-in fade-in duration-300">
      
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#181818] via-[#111111] to-[#111111] border-b border-[#D4AF37]/15 py-12 lg:py-16">
        {/* Ambient Glow */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-neutral-400 mb-6">
            <button onClick={onNavigateHome} className="hover:text-[#D4AF37] transition-colors">
              Home
            </button>
            <ChevronRight className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-white font-medium">{title}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-5 text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{tagline}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white leading-tight">
                {title} Collection
              </h1>

              <p className="text-neutral-300 text-sm sm:text-base font-light leading-relaxed max-w-2xl">
                {description}
              </p>

              <div className="pt-2 flex flex-wrap gap-4 items-center">
                <button
                  onClick={scrollToGrid}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#AA7C11] text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-95 transition-all flex items-center gap-2 shadow-xl shadow-[#D4AF37]/20 active:scale-95"
                >
                  <span>SHOP THE COLLECTION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={scrollToGrid}
                  className="px-6 py-3.5 rounded-xl bg-black border border-white/20 text-white font-semibold text-xs uppercase tracking-wider hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
                >
                  EXPLORE COLLECTIONS
                </button>
              </div>

              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-2 text-[11px] text-neutral-400 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>100% Certified Original</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>5-Year Global Warranty</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>Insured Express Shipping</span>
                </div>
              </div>

            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative flex justify-center items-center order-first lg:order-last">
              <div className="relative w-full max-w-sm group">
                <div className="absolute inset-0 rounded-3xl bg-[#D4AF37]/20 blur-xl group-hover:bg-[#D4AF37]/30 transition-all pointer-events-none"></div>
                <TuradoWatchImage
                  src={heroImage}
                  alt={`TURADO ${title} Collection`}
                  className="w-full h-[320px] sm:h-[380px] object-cover rounded-3xl group-hover:scale-[1.02] transition-transform duration-500"
                  containerClassName="relative w-full h-[320px] sm:h-[380px] rounded-3xl border border-[#D4AF37]/40 shadow-2xl shadow-black overflow-hidden"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md border border-[#D4AF37]/30 p-2.5 rounded-2xl flex items-center justify-between text-xs pointer-events-none">
                  <span className="text-[#D4AF37] font-serif font-bold">Featured Masterpiece</span>
                  <span className="text-white font-mono">{startingPrice}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. COLLECTION TOOLBAR & PRODUCT GRID SECTION */}
      <section id="collection-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-left">
        
        {/* EXACT REFERENCE TOOLBAR ROW */}
        <div className="bg-[#181818] border border-white/15 rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          
          {/* Left: Filters Button + Sort Dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            
            {/* Filter Drawer Trigger Button */}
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

            {/* Sort Dropdown */}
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

          {/* Center: Collection Category Pills (Matching reference tab design) */}
          <div className="flex items-center bg-black/60 border border-white/10 p-1 rounded-xl overflow-x-auto max-w-full">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                  selectedFilter === cat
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
            {filteredWatches.length} OUT OF {watches.length} PRODUCTS
          </div>

        </div>

        {/* 3. PRODUCT GRID (Desktop: 4 columns, Tablet: 2, Mobile: 1) */}
        {filteredWatches.length === 0 ? (
          <div className="py-20 text-center bg-[#1C1C1C] rounded-2xl border border-white/10">
            <p className="text-neutral-400 text-sm mb-4">No timepieces match your current active filters or search terms.</p>
            <button
              onClick={() => {
                setSelectedFilter('All Watches');
                setSearchQuery('');
                setDrawerFilters(DEFAULT_FILTERS);
              }}
              className="px-6 py-2.5 bg-[#D4AF37] text-black text-xs font-bold rounded-xl uppercase tracking-wider"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredWatches.map((watch) => {
              const isWishlisted = wishlist.some((w) => w.id === watch.id);

              return (
                <div
                  key={watch.id}
                  className="group relative bg-[#1C1C1C] rounded-2xl overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-500 flex flex-col justify-between shadow-xl hover:-translate-y-1"
                >
                  {/* Product Image & Badges */}
                  <div className="relative h-64 overflow-hidden bg-neutral-900 cursor-pointer" onClick={() => onQuickView(watch)}>
                    <TuradoWatchImage
                      src={watch.image}
                      alt={watch.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      containerClassName="relative w-full h-full overflow-hidden"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent opacity-80 pointer-events-none"></div>

                    {/* Discount Badge */}
                    {watch.discountBadge && (
                      <div className="absolute top-3 left-3 bg-[#D4AF37] text-black font-extrabold text-[10px] uppercase px-2.5 py-0.5 rounded-full shadow-md">
                        {watch.discountBadge}
                      </div>
                    )}

                    {/* Wishlist Heart Icon Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(watch);
                      }}
                      aria-label="Toggle Wishlist"
                      className={`absolute top-3 right-3 p-2 rounded-full border transition-all ${
                        isWishlisted
                          ? 'bg-[#D4AF37] border-[#D4AF37] text-black scale-110'
                          : 'bg-black/60 border-white/20 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-black' : ''}`} />
                    </button>

                    {/* Quick View Hover Button */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(watch);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-black/90 text-[#D4AF37] border border-[#D4AF37]/50 text-xs font-bold uppercase tracking-wider hover:bg-[#D4AF37] hover:text-black transition-all flex items-center gap-2 shadow-xl"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between text-left">
                    <div>
                      {/* Rating & Brand */}
                      <div className="flex items-center justify-between mb-2 text-xs">
                        <span className="text-[#D4AF37] font-semibold text-[10px] tracking-widest uppercase">TURADO</span>
                        <div className="flex items-center gap-1 text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span className="font-bold text-white text-xs">{watch.rating.toFixed(1)}</span>
                          <span className="text-neutral-500 text-[10px]">({watch.reviewCount})</span>
                        </div>
                      </div>

                      <h3 
                        onClick={() => onQuickView(watch)}
                        className="font-serif font-bold text-white text-base leading-snug mb-1 hover:text-[#D4AF37] transition-colors cursor-pointer line-clamp-1"
                      >
                        {watch.name}
                      </h3>

                      <p className="text-neutral-400 text-xs font-light line-clamp-2 mb-4 leading-relaxed">
                        {watch.tagline || watch.description}
                      </p>
                    </div>

                    <div>
                      {/* Price & Action Button */}
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-lg font-mono font-bold text-white">
                          ₹{watch.price.toLocaleString('en-IN')}
                        </span>
                        {watch.originalPrice && (
                          <span className="text-xs font-mono text-neutral-500 line-through">
                            ₹{watch.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => onAddToCart(watch)}
                        className="w-full py-3 rounded-xl bg-black border border-[#D4AF37]/30 group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 shadow-md"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </section>

      {/* Filter Drawer Component */}
      <FilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={drawerFilters}
        onApplyFilters={(newFilters) => setDrawerFilters(newFilters)}
        onResetFilters={() => setDrawerFilters(DEFAULT_FILTERS)}
        totalResultsCount={filteredWatches.length}
      />

    </div>
  );
};
