import React from 'react';
import { Watch } from '../types';
import { WatchCard } from './WatchCard';
import { Sparkles, Flame, ShieldCheck } from 'lucide-react';

interface NewArrivalsProps {
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  allWatches?: Watch[];
}

export const NewArrivals: React.FC<NewArrivalsProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  allWatches = [],
}) => {
  // Get all watches flagged as isNewArrival or having discountBadge 'NEW ARRIVAL'
  const newArrivalList = allWatches.filter(
    (w) => w.isNewArrival || w.discountBadge?.toUpperCase().includes('NEW')
  );

  if (newArrivalList.length === 0) return null;

  return (
    <section id="new-arrivals" className="py-24 bg-gradient-to-b from-[#0A0A0A] via-[#121212] to-[#0A0A0A] relative overflow-hidden border-t border-[#D4AF37]/20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-4 shadow-lg shadow-[#D4AF37]/10 animate-pulse">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>2026 Luxury Releases</span>
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>

          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4 tracking-tight">
            New Arrivals Collection
          </h2>

          <p className="text-neutral-300 text-sm font-light leading-relaxed max-w-2xl mx-auto">
            Discover our newest haute horology masterpieces. Featuring custom two-tone chronographs, crimson tonneau skeletons, 1947 coin dials, and double-spiral Tubogas gold timepieces.
          </p>

          <div className="flex items-center justify-center gap-6 mt-6 text-xs text-neutral-400 font-mono">
            <span className="flex items-center gap-1.5 text-amber-400">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              100% Authentic TURADO Calibers
            </span>
            <span className="hidden sm:inline text-neutral-600">•</span>
            <span className="hidden sm:inline text-neutral-300">Complimentary Global Insured Delivery</span>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newArrivalList.map((watch) => (
            <WatchCard
              key={`new-arrival-${watch.id}`}
              watch={watch}
              isWishlisted={wishlist.some((w) => w.id === watch.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
