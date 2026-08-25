import React from 'react';
import { TURADO_EXPERIENCE_ITEMS } from '../data/watches';
import { Sparkles, CheckCircle } from 'lucide-react';
import { TuradoWatchImage } from './TuradoWatchImage';

export const LuxuryExperience: React.FC = () => {
  return (
    <section className="py-24 bg-[#111111] relative overflow-hidden border-t border-[#D4AF37]/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>The Art of Horology</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            The TURADO Luxury Experience
          </h2>
          <p className="text-neutral-300 text-sm font-light leading-relaxed">
            Immerse yourself in a world where timekeeping becomes an expression of personal distinction.
          </p>
        </div>

        {/* Alternating Image and Text Blocks */}
        {TURADO_EXPERIENCE_ITEMS.map((item, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={item.title}
              className={`grid lg:grid-cols-2 items-center gap-12 ${
                isEven ? '' : 'lg:grid-flow-dense'
              }`}
            >
              {/* Image Box */}
              <div
                className={`relative rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl group ${
                  isEven ? '' : 'lg:col-start-2'
                }`}
              >
                <TuradoWatchImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-700"
                  containerClassName="relative w-full h-[380px] overflow-hidden"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-black/80 border border-[#D4AF37]/40 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-[#D4AF37]">
                  {item.badge}
                </div>
              </div>

              {/* Text Box */}
              <div className={`text-left space-y-4 ${isEven ? '' : 'lg:col-start-1'}`}>
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold block">
                  {item.subtitle}
                </span>
                <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-neutral-200">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                    <span>Micro-grained satin polishing & beveling</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-200">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                    <span>Tested to 10,000 g shock impact resilience</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-200">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                    <span>Hand-inspected by certified master watchmakers</span>
                  </div>
                </div>

              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
};
