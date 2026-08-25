import React from 'react';
import { WATCHES } from '../data/watches';
import { WatchCard } from './WatchCard';
import { Watch } from '../types';
import { Sparkles } from 'lucide-react';

interface BestSellersProps {
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
}

export const BestSellers: React.FC<BestSellersProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) => {
  const bestSellersList = WATCHES.filter((w) => w.isBestSeller).slice(0, 6);

  return (
    <section id="bestsellers" className="py-24 bg-[#111111] relative overflow-hidden border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Most Coveted Timepieces</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Best Sellers
          </h2>
          <p className="text-neutral-300 text-sm font-light leading-relaxed">
            Hand-selected by horology connoisseurs worldwide. These top-rated models represent the epitome of TURADO precision and design.
          </p>
        </div>

        {/* 6 Product Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellersList.map((watch) => (
            <WatchCard
              key={watch.id}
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
