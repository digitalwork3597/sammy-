import React, { useState, useMemo } from 'react';
import { Watch } from '../types';
import { 
  Sparkles, 
  ArrowLeft, 
  Search, 
  SlidersHorizontal, 
  Clock, 
  Gem, 
  Activity, 
  Cpu, 
  Timer, 
  Award, 
  Check, 
  Heart, 
  Eye, 
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { TuradoWatchImage } from './TuradoWatchImage';

interface CategoriesPageProps {
  allWatches: Watch[];
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onNavigateHome: () => void;
  onOpenConcierge?: () => void;
  initialCategory?: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  tagline: string;
  description: string;
  startingPrice: string;
  image: string;
  icon: React.ReactNode;
  badge: string;
  specs: {
    movement: string;
    material: string;
    waterResistance: string;
    bestFor: string;
  };
}

export const CATEGORIES_DATA: CategoryInfo[] = [
  {
    id: 'Classic Watches',
    name: 'Classic Watches',
    tagline: 'Timeless Elegance & Pure Simplicity',
    description: 'Refined dials, sunburst guilloché patterns, Italian calfskin, and stainless steel crafted for timeless daily attire.',
    startingPrice: '₹24,999',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1000',
    icon: <Clock className="w-5 h-5 text-[#D4AF37]" />,
    badge: 'Heritage Collection',
    specs: {
      movement: 'Automatic Caliber / Precision Quartz',
      material: '316L Stainless Steel',
      waterResistance: '50m / 5 ATM',
      bestFor: 'Formal Wear & Business Elegance'
    }
  },
  {
    id: 'Luxury Watches',
    name: 'Luxury Watches',
    tagline: 'Haute Horlogerie & Grand Complications',
    description: '18K gold and solid platinum casing featuring hand-polished flying tourbillons, skeletonized rotors, and sapphire exhibition cases.',
    startingPrice: '₹89,999',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1000',
    icon: <Gem className="w-5 h-5 text-[#D4AF37]" />,
    badge: 'Haute Horlogerie',
    specs: {
      movement: 'Flying Tourbillon & Grand Skeleton',
      material: '18K Gold & Platinum 950',
      waterResistance: '50m - 100m',
      bestFor: 'Collectors & Black-Tie Galas'
    }
  },
  {
    id: 'Sports Watches',
    name: 'Sports Watches',
    tagline: 'Rugged Durability & High Velocity',
    description: 'Aerospace-grade titanium body, 100m water resistance, ceramic tachymeter bezels, and shock-resistant sapphire crystal.',
    startingPrice: '₹34,999',
    image: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&q=80&w=1000',
    icon: <Activity className="w-5 h-5 text-[#D4AF37]" />,
    badge: 'Extreme Precision',
    specs: {
      movement: 'High-Beat Automatic Chronograph',
      material: 'Aerospace Grade 5 Titanium',
      waterResistance: '100m / 10 ATM',
      bestFor: 'High Velocity & Aquatic Sports'
    }
  },
  {
    id: 'Smart Watches',
    name: 'Smart Watches',
    tagline: 'Connected Intelligence & Hybrid Precision',
    description: 'Seamless integration of mechanical aesthetics with high-definition AMOLED sapphire touch display and health telemetry.',
    startingPrice: '₹19,999',
    image: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&q=80&w=1000',
    icon: <Cpu className="w-5 h-5 text-[#D4AF37]" />,
    badge: 'Hybrid Telemetry',
    specs: {
      movement: 'Smart Hybrid Core & Telemetry OS',
      material: 'Anodized Aircraft Aluminum',
      waterResistance: '50m / 5 ATM',
      bestFor: 'Fitness Tracking & Modern Connectivity'
    }
  },
  {
    id: 'Chronograph Watches',
    name: 'Chronograph Watches',
    tagline: 'Multi-Dial Speed & Timing Precision',
    description: 'Triple sub-dial chronograph functions, tachymeter scales, polished pushers, and split-second measurement capabilities.',
    startingPrice: '₹34,999',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=1000',
    icon: <Timer className="w-5 h-5 text-[#D4AF37]" />,
    badge: 'Speedometer Tech',
    specs: {
      movement: 'Multi-Subdial Chronograph Caliber',
      material: '316L Steel & Ceramic Bezel',
      waterResistance: '100m / 10 ATM',
      bestFor: 'Motorsports & Precision Timing'
    }
  },
  {
    id: 'Limited Edition Watches',
    name: 'Limited Edition Watches',
    tagline: 'Rare Collectible Masterpieces',
    description: 'Exclusive numbered editions with exhibition casebacks, moonphase complications, and hand-finished skeletonized mechanics.',
    startingPrice: '₹38,999',
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1000',
    icon: <Award className="w-5 h-5 text-[#D4AF37]" />,
    badge: 'Numbered Edition',
    specs: {
      movement: 'Custom Skeletonized Masterpiece',
      material: '18K Gold, Platinum & Damascened Steel',
      waterResistance: '50m / 5 ATM',
      bestFor: 'Exclusive Vault Collections'
    }
  },
];

export const CategoriesPage: React.FC<CategoriesPageProps> = ({
  allWatches,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigateHome,
  onOpenConcierge,
  initialCategory = 'All'
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Filter watches according to selected category and search
  const filteredWatches = useMemo(() => {
    return allWatches.filter((watch) => {
      // Category Match Logic
      let matchesCat = false;
      if (selectedCategory === 'All') {
        matchesCat = true;
      } else if (selectedCategory === 'Chronograph Watches') {
        matchesCat = 
          watch.name.toLowerCase().includes('chrono') || 
          watch.tagline.toLowerCase().includes('chrono') ||
          watch.movement.toLowerCase().includes('chrono') ||
          watch.complications.some(c => c.toLowerCase().includes('chrono'));
      } else if (selectedCategory === 'Limited Edition Watches') {
        matchesCat = 
          watch.price >= 38000 || 
          watch.category === 'Luxury Watches' || 
          watch.complications.some(c => c.toLowerCase().includes('tourbillon') || c.toLowerCase().includes('skeleton') || c.toLowerCase().includes('limited'));
      } else {
        matchesCat = watch.category === selectedCategory;
      }

      // Search Query Logic
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        watch.name.toLowerCase().includes(q) ||
        watch.tagline.toLowerCase().includes(q) ||
        watch.material.toLowerCase().includes(q) ||
        watch.strap.toLowerCase().includes(q) ||
        watch.movement.toLowerCase().includes(q);

      return matchesCat && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [allWatches, selectedCategory, searchQuery, sortBy]);

  const categoriesList = ['All', ...CATEGORIES_DATA.map(c => c.name)];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20 font-sans">
      
      {/* Top Header & Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-left">
        <div className="flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-[#D4AF37]/20">
          
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#181818] border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold text-xs transition-all shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <button onClick={onNavigateHome} className="hover:text-[#D4AF37] transition-colors">Home</button>
            <span>/</span>
            <span className="text-[#D4AF37] font-semibold">Watch Categories</span>
          </div>
        </div>
      </div>

      {/* Hero Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-4 shadow-lg shadow-[#D4AF37]/10">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>PORTFOLIO & CATEGORIES</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FFF1B5] via-[#D4AF37] to-[#AA7C11] mb-4 tracking-tight">
          TURADO Watch Categories
        </h1>

        <p className="text-neutral-300 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
          Organize and explore our entire timepiece collection. From classic leather dress watches to grand tourbillons and high-speed titanium chronographs.
        </p>
      </section>

      {/* Category Showcase Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-20 text-left">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-serif font-bold text-white flex items-center gap-2">
              <span className="text-[#D4AF37]">Explore By</span> Style & Purpose
            </h2>
            <p className="text-xs text-neutral-400 font-light mt-1">Select any category to view specialized timepieces</p>
          </div>
          <span className="hidden sm:inline-block text-xs text-[#D4AF37] font-semibold uppercase tracking-widest">
            {CATEGORIES_DATA.length} Distinct Collections
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES_DATA.map((cat) => {
            const isSelected = selectedCategory === cat.name;

            return (
              <div
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  const targetEl = document.getElementById('category-products-anchor');
                  if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected 
                    ? 'border-[#D4AF37] bg-[#161616] shadow-xl shadow-[#D4AF37]/15 ring-1 ring-[#D4AF37]' 
                    : 'border-[#D4AF37]/20 bg-[#121212] hover:border-[#D4AF37]/60 hover:bg-[#161616]'
                }`}
              >
                {/* Background Image Container */}
                <div className="relative h-52 w-full overflow-hidden bg-neutral-900">
                  <TuradoWatchImage
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent"></div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#D4AF37]/40 flex items-center gap-1.5 text-[10px] text-[#D4AF37] font-semibold tracking-wider uppercase">
                    {cat.icon}
                    <span>{cat.badge}</span>
                  </div>

                  {/* Starting Price Tag */}
                  <div className="absolute top-3 right-3 bg-[#D4AF37] text-black font-extrabold text-xs px-3 py-1 rounded-full shadow-lg">
                    {cat.startingPrice}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[#D4AF37] text-xs font-medium tracking-wide mb-2">
                      {cat.tagline}
                    </p>
                    <p className="text-neutral-300 text-xs font-light leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="pt-2 border-t border-white/10 flex justify-between items-center text-xs font-semibold">
                    <span className="text-neutral-400">
                      {allWatches.filter(w => {
                        if (cat.name === 'Chronograph Watches') return w.movement.toLowerCase().includes('chrono') || w.name.toLowerCase().includes('chrono');
                        if (cat.name === 'Limited Edition Watches') return w.price >= 38000 || w.category === 'Luxury Watches';
                        return w.category === cat.name;
                      }).length} Models Available
                    </span>

                    <span className="text-[#D4AF37] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Browse Collection <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Filter & Product Display Section */}
      <section id="category-products-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 text-left border-t border-[#D4AF37]/20">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-white">
              {selectedCategory === 'All' ? 'Complete Watch Catalog' : selectedCategory}
            </h2>
            <p className="text-xs text-neutral-400 font-light mt-1">
              Showing {filteredWatches.length} handcrafted timepieces in {selectedCategory}
            </p>
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#D4AF37]" />
            <input
              type="text"
              placeholder="Search category watches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#181818] border border-[#D4AF37]/30 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Pills & Sort Dropdown */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-10 pb-4 border-b border-white/10">
          
          {/* Scrollable Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {categoriesList.map((catName) => {
              const active = selectedCategory === catName;
              return (
                <button
                  key={catName}
                  onClick={() => setSelectedCategory(catName)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold shadow-lg shadow-[#D4AF37]/20'
                      : 'bg-[#181818] border border-white/10 text-neutral-300 hover:text-white hover:border-[#D4AF37]/50'
                  }`}
                >
                  {catName}
                </button>
              );
            })}
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-3 self-end lg:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs text-neutral-400">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#181818] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Watch Product Grid */}
        {filteredWatches.length === 0 ? (
          <div className="text-center py-20 bg-[#121212] rounded-2xl border border-white/10 p-8">
            <p className="text-lg font-serif font-semibold text-neutral-300 mb-2">
              No timepieces found in this filter option
            </p>
            <p className="text-xs text-neutral-500 mb-6">
              Try adjusting your search terms or select another category filter above.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-black font-bold text-xs hover:bg-[#FFF1B5] transition-colors"
            >
              Reset Category Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredWatches.map((watch) => {
              const isWishlisted = wishlist.some((w) => w.id === watch.id);

              return (
                <div
                  key={watch.id}
                  className="group bg-[#121212] rounded-2xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-[#D4AF37]/10"
                >
                  {/* Watch Image Header */}
                  <div className="relative aspect-square w-full bg-neutral-900 overflow-hidden">
                    <TuradoWatchImage
                      src={watch.image}
                      alt={watch.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      containerClassName="w-full h-full"
                    />

                    {/* Discount Badge */}
                    {watch.discountBadge && (
                      <span className="absolute top-3 left-3 bg-[#D4AF37] text-black font-extrabold text-[10px] px-2.5 py-1 rounded-full shadow">
                        {watch.discountBadge}
                      </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={() => onToggleWishlist(watch)}
                      className={`absolute top-3 right-3 p-2 rounded-full border backdrop-blur-md transition-colors ${
                        isWishlisted
                          ? 'bg-rose-600/90 border-rose-500 text-white'
                          : 'bg-black/60 border-white/20 text-neutral-300 hover:text-white hover:border-[#D4AF37]'
                      }`}
                      title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>

                    {/* Quick View Hover Button */}
                    <button
                      onClick={() => onQuickView(watch)}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/80 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/50 text-xs font-semibold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>

                  {/* Details Area */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex justify-between items-center text-[10px] uppercase font-semibold text-[#D4AF37] tracking-wider mb-1">
                        <span>{watch.category}</span>
                        <span>{watch.movement}</span>
                      </div>

                      <h3 className="font-serif font-bold text-sm text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                        {watch.name}
                      </h3>

                      <p className="text-neutral-400 text-xs font-light line-clamp-1 mt-0.5">
                        {watch.tagline}
                      </p>
                    </div>

                    {/* Pricing and Add to Cart */}
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-base font-bold text-[#D4AF37]">
                          ₹{watch.price.toLocaleString('en-IN')}
                        </div>
                        {watch.originalPrice && (
                          <div className="text-[10px] text-neutral-500 line-through">
                            ₹{watch.originalPrice.toLocaleString('en-IN')}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => onAddToCart(watch)}
                        className="px-3.5 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#FFF1B5] text-black font-extrabold text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-[#D4AF37]/10"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Category Specification Comparison Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-24 text-left">
        <div className="bg-[#121212] rounded-3xl border border-[#D4AF37]/30 p-8 lg:p-12 shadow-2xl">
          <div className="max-w-2xl mb-8">
            <span className="text-[#D4AF37] uppercase text-xs font-semibold tracking-widest block mb-1">
              CATEGORY SPECIFICATION MATRIX
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Understanding TURADO Watch Categories
            </h3>
            <p className="text-neutral-300 text-xs font-light mt-2 leading-relaxed">
              Compare primary movements, materials, and water resistance specs across each distinct category in our collection.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-neutral-300">
              <thead className="border-b border-[#D4AF37]/30 text-[#D4AF37] uppercase font-serif tracking-wider">
                <tr>
                  <th className="py-3 px-4 font-bold">Category</th>
                  <th className="py-3 px-4 font-bold">Primary Movement</th>
                  <th className="py-3 px-4 font-bold">Case Material</th>
                  <th className="py-3 px-4 font-bold">Water Rating</th>
                  <th className="py-3 px-4 font-bold">Best Suited For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {CATEGORIES_DATA.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 font-serif font-bold text-white flex items-center gap-2">
                      <span className="p-1 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30">{c.icon}</span>
                      <span>{c.name}</span>
                    </td>
                    <td className="py-4 px-4 font-light">{c.specs.movement}</td>
                    <td className="py-4 px-4 font-light">{c.specs.material}</td>
                    <td className="py-4 px-4 font-light text-[#D4AF37] font-medium">{c.specs.waterResistance}</td>
                    <td className="py-4 px-4 font-light">{c.specs.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* AI Concierge Banner */}
      {onOpenConcierge && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 text-center">
          <div className="bg-gradient-to-r from-[#181818] via-[#221F18] to-[#181818] rounded-3xl border border-[#D4AF37]/40 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI BESPOKE CONCIERGE</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white">
                Unsure Which Category Fits Your Style?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                Our AI Luxury Concierge analyzes your wardrobe, lifestyle, and wrist dimensions to recommend the perfect watch category.
              </p>
              <button
                onClick={onOpenConcierge}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FFF1B5] via-[#D4AF37] to-[#AA7C11] text-black font-extrabold text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-transform"
              >
                <Sparkles className="w-4 h-4" />
                <span>Ask TURADO Concierge</span>
              </button>
            </div>
          </div>
        </section>
      )}

    </div>
  );
};
