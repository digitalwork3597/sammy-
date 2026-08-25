import React from 'react';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { Watch } from '../types';
import { TuradoWatchImage } from './TuradoWatchImage';

interface WatchCardProps {
  watch: Watch;
  isWishlisted: boolean;
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
}

export const WatchCard: React.FC<WatchCardProps> = ({
  watch,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) => {
  return (
    <div className="group relative bg-[#1C1C1C] rounded-2xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 p-4 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#D4AF37]/10">
      
      {/* Top Badges & Wishlist Button */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-black mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500 border border-white/5">
        
        {watch.discountBadge && (
          <span className="absolute top-3 left-3 z-10 bg-[#D4AF37] text-black text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
            {watch.discountBadge}
          </span>
        )}

        {/* Wishlist Toggle Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(watch);
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md border transition-all ${
            isWishlisted
              ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
              : 'bg-black/70 text-neutral-300 border-white/10 hover:text-[#D4AF37]'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className="w-4 h-4 fill-current" />
        </button>

        {/* Watch Image */}
        <TuradoWatchImage
          src={watch.image}
          alt={watch.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 cursor-pointer"
          containerClassName="relative w-full h-full overflow-hidden"
          onClick={() => onQuickView(watch)}
        />

        {/* Quick View Overlay Button */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={() => onQuickView(watch)}
            className="px-4 py-2 rounded-xl bg-black/90 text-[#D4AF37] border border-[#D4AF37]/50 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#D4AF37] hover:text-black transition-all shadow-xl backdrop-blur-md"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick Inspect
          </button>
        </div>
      </div>

      {/* Watch Info */}
      <div className="space-y-2 text-left flex-1 flex flex-col justify-between">
        
        <div>
          <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold mb-1">
            <span className="flex items-center gap-1.5">
              <span className="bg-[#D4AF37] text-black font-extrabold px-1.5 py-0.2 rounded-[3px] text-[8px] tracking-wider">TURADO</span>
              <span className="text-[#D4AF37]">{watch.category}</span>
            </span>
            <div className="flex items-center gap-1 text-[#D4AF37]">
              <Star className="w-3 h-3 fill-current" />
              <span>{watch.rating.toFixed(1)}</span>
            </div>
          </div>

          <h3
            onClick={() => onQuickView(watch)}
            className="font-serif font-bold text-lg text-white group-hover:text-[#D4AF37] transition-colors cursor-pointer line-clamp-1"
          >
            {watch.name}
          </h3>

          <p className="text-neutral-400 text-xs font-light line-clamp-2 mt-1">
            {watch.tagline}
          </p>
        </div>

        {/* Specs Pill Summary */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          <span className="text-[10px] px-2 py-0.5 rounded bg-black/50 text-neutral-300 border border-white/10">
            {watch.movement}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-black/50 text-neutral-300 border border-white/10">
            {watch.material}
          </span>
        </div>

        {/* Price and Buy Now Button */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between mt-2">
          <div>
            <div className="text-lg font-serif font-bold text-[#D4AF37]">
              ₹{watch.price.toLocaleString('en-IN')}
            </div>
            {watch.originalPrice && (
              <span className="text-xs text-neutral-500 line-through">
                ₹{watch.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            onClick={() => onAddToCart(watch)}
            className="px-3.5 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#b8952b] text-black font-extrabold text-xs uppercase tracking-wider active:scale-95 transition-all flex items-center gap-1.5 shadow-md shadow-[#D4AF37]/20"
            id={`buy-now-${watch.id}`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Buy Now</span>
          </button>
        </div>

      </div>

    </div>
  );
};

