import React from 'react';
import { TURADO_COLLECTIONS } from '../data/watches';
import { ArrowRight, Sparkles } from 'lucide-react';
import { TuradoWatchImage } from './TuradoWatchImage';

interface FeaturedCollectionsProps {
  onSelectCategory: (category: string) => void;
  onNavigateToClassic?: () => void;
  onNavigateTo?: (path: string) => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({ 
  onSelectCategory,
  onNavigateToClassic,
  onNavigateTo,
}) => {
  return (
    <section id="collections" className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Curated Horology</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Featured Collections
          </h2>
          <p className="text-neutral-300 text-sm font-light leading-relaxed">
            Explore our four distinctive timepiece categories, each meticulously engineered to reflect individual character and prestige.
          </p>
        </div>

        {/* 4 Category Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TURADO_COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className="group relative bg-[#1C1C1C] rounded-2xl overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Category Image Container */}
              <div className="relative h-64 overflow-hidden">
                <TuradoWatchImage
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  containerClassName="relative w-full h-full overflow-hidden"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/40 to-transparent pointer-events-none"></div>
                
                {/* Starting Price Badge */}
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md border border-[#D4AF37]/40 px-3 py-1 rounded-full text-[11px] font-bold text-[#D4AF37]">
                  From {col.startingPrice}
                </div>
              </div>

              {/* Category Info */}
              <div className="p-6 pt-2 flex-1 flex flex-col justify-between text-left">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold block mb-1">
                    {col.tagline}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-neutral-400 text-xs font-light leading-relaxed line-clamp-3 mb-6">
                    {col.description}
                  </p>
                </div>

                <a
                  href={col.path}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigateTo) {
                      onNavigateTo(col.path);
                    } else if (col.id === 'classic-watches' && onNavigateToClassic) {
                      onNavigateToClassic();
                    } else {
                      onSelectCategory(col.category);
                    }
                  }}
                  className="w-full py-3 rounded-xl bg-black border border-[#D4AF37]/30 group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  id={`explore-col-${col.id}`}
                >
                  <span>{col.buttonText || `EXPLORE ${col.name.toUpperCase()} →`}</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
