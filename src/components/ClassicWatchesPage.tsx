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
  Award, 
  Truck,
  SlidersHorizontal
} from 'lucide-react';
import { CLASSIC_WATCHES_LIST, ClassicWatchItem } from '../data/classicWatches';
import { Watch } from '../types';
import { TuradoWatchImage } from './TuradoWatchImage';

interface ClassicWatchesPageProps {
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onNavigateHome: () => void;
}

const FILTER_CATEGORIES = [
  'All Watches',
  'Leather Strap',
  'Stainless Steel',
  'Chronograph',
  'Gold Collection',
  'Vintage',
] as const;

export const ClassicWatchesPage: React.FC<ClassicWatchesPageProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigateHome,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All Watches');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Filter & Sort Logic
  const filteredWatches = useMemo(() => {
    return CLASSIC_WATCHES_LIST.filter((watch) => {
      if (selectedFilter === 'All Watches') return true;
      return watch.filterCategory === selectedFilter;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedFilter, sortBy]);

  const scrollToGrid = () => {
    const gridEl = document.getElementById('classic-collection-grid');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white pt-24 pb-20 animate-in fade-in duration-300">
      
      {/* 1. Collection Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#181818] via-[#111111] to-[#111111] border-b border-[#D4AF37]/15 py-16 lg:py-24">
        {/* Ambient Glow */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute top-0 left-10 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-left animate-in slide-in-from-bottom-6 duration-500">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>TIMELESS CRAFTSMANSHIP</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
                Classic Watch Collection
              </h1>

              <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed max-w-2xl">
                Discover refined timepieces crafted for timeless style, everyday elegance, and lasting sophistication.
              </p>

              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <button
                  onClick={scrollToGrid}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#AA7C11] text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-95 transition-all flex items-center gap-2 shadow-xl shadow-[#D4AF37]/20 active:scale-95"
                  id="shop-classic-collection-btn"
                >
                  <span>SHOP THE COLLECTION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onNavigateHome}
                  className="px-6 py-4 rounded-xl border border-white/20 text-neutral-300 hover:text-white hover:border-[#D4AF37]/50 text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  ← Back to Home
                </button>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-4 text-xs text-neutral-400 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>100% Certified Original</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>2-Year Global Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Insured Express Shipping</span>
                </div>
              </div>

            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative flex justify-center items-center order-first lg:order-last">
              <div className="relative w-full max-w-md group">
                <div className="absolute inset-0 rounded-3xl bg-[#D4AF37]/20 blur-xl group-hover:bg-[#D4AF37]/30 transition-all pointer-events-none"></div>
                <TuradoWatchImage
                  src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1200"
                  alt="TURADO Classic Watch Collection"
                  className="w-full h-[400px] sm:h-[460px] object-cover rounded-3xl group-hover:scale-[1.02] transition-transform duration-500"
                  containerClassName="relative w-full h-[400px] sm:h-[460px] rounded-3xl border border-[#D4AF37]/40 shadow-2xl shadow-black overflow-hidden"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md border border-[#D4AF37]/30 p-3 rounded-2xl flex items-center justify-between text-xs pointer-events-none">
                  <span className="text-[#D4AF37] font-serif font-bold">Featured Heritage Piece</span>
                  <span className="text-white font-mono">From ₹19,999</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Category Filter & Sorting Section */}
      <section id="classic-collection-grid" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-left">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 border-b border-white/10 pb-6">
          
          {/* Horizontally Scrollable Category Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {FILTER_CATEGORIES.map((category) => {
              const isActive = selectedFilter === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedFilter(category)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? 'bg-[#D4AF37] text-black font-extrabold shadow-lg shadow-[#D4AF37]/25 scale-105'
                      : 'bg-[#1C1C1C] border border-white/10 text-neutral-300 hover:text-white hover:border-[#D4AF37]/40'
                  }`}
                  id={`filter-btn-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs text-neutral-400 font-medium">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#1C1C1C] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="featured">Featured Allocations</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

        </div>

        {/* Selected Category Count */}
        <div className="flex justify-between items-center mb-6 text-xs text-neutral-400">
          <span>Showing <strong className="text-[#D4AF37] font-mono">{filteredWatches.length}</strong> Classic Timepieces</span>
          <span>Filtered by: <span className="text-white font-semibold">{selectedFilter}</span></span>
        </div>

        {/* 3. Product Collection Grid (Desktop: 4, Tablet: 2, Mobile: 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredWatches.map((watch) => {
            const isWishlisted = wishlist.some((w) => w.id === watch.id);

            return (
              <div
                key={watch.id}
                className="group relative bg-[#1C1C1C] rounded-2xl overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-500 flex flex-col justify-between shadow-xl"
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

                  {/* Quick View Button on Image Hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(watch);
                      }}
                      className="px-4 py-2 rounded-xl bg-black/80 border border-[#D4AF37]/60 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-xl backdrop-blur-md"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-3">
                  
                  <div>
                    {/* Rating & Category */}
                    <div className="flex items-center justify-between text-[11px] mb-1.5">
                      <span className="text-[#D4AF37] font-semibold tracking-wider uppercase">
                        {watch.filterCategory}
                      </span>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Star className="w-3 h-3 fill-amber-400" />
                        <span className="font-mono text-white font-bold">{watch.rating}</span>
                        <span className="text-neutral-500 text-[10px]">({watch.reviewCount})</span>
                      </div>
                    </div>

                    {/* Product Name */}
                    <h3 
                      onClick={() => onQuickView(watch)}
                      className="font-serif font-bold text-lg text-white group-hover:text-[#D4AF37] transition-colors cursor-pointer line-clamp-1"
                    >
                      {watch.name}
                    </h3>

                    {/* Short Description */}
                    <p className="text-neutral-400 text-xs font-light line-clamp-2 leading-relaxed mt-1">
                      {watch.description}
                    </p>
                  </div>

                  {/* Price & Action Buttons */}
                  <div className="pt-2 border-t border-white/10 space-y-3">
                    
                    {/* Price Block */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-serif font-bold text-[#D4AF37]">
                        ₹{watch.price.toLocaleString('en-IN')}
                      </span>
                      {watch.originalPrice && (
                        <span className="text-xs text-neutral-500 line-through">
                          ₹{watch.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    {/* Buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onAddToCart(watch)}
                        className="py-2.5 px-3 rounded-xl bg-[#D4AF37] hover:bg-[#b8952b] text-black font-extrabold text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add To Cart</span>
                      </button>

                      <button
                        onClick={() => onQuickView(watch)}
                        className="py-2.5 px-3 rounded-xl bg-black border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#D4AF37] font-bold text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View</span>
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* 4. Luxury Craftsmanship Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 my-16">
        <div className="bg-[#1C1C1C] border border-[#D4AF37]/30 rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-left max-w-xl z-10">
            <span className="text-xs text-[#D4AF37] font-semibold uppercase tracking-widest block">Bespoke Horology</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">Can’t find your exact specification?</h2>
            <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
              Customize your Classic Watch with personalized dial colorways, hand-stitched leather straps, and custom caseback laser engraving in our TURADO Bespoke Studio.
            </p>
          </div>
          <button
            onClick={() => {
              onNavigateHome();
              setTimeout(() => {
                const customizerEl = document.getElementById('customizer');
                if (customizerEl) customizerEl.scrollIntoView({ behavior: 'smooth' });
              }, 200);
            }}
            className="px-8 py-4 rounded-xl bg-[#D4AF37] hover:bg-[#b8952b] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-xl whitespace-nowrap z-10 shrink-0"
          >
            Launch Bespoke Studio
          </button>
        </div>
      </section>

    </div>
  );
};
