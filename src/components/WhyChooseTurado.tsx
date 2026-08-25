import React from 'react';
import { TURADO_FEATURES } from '../data/watches';
import { Cpu, ShieldCheck, Droplets, Feather, Award, Zap, Sparkles } from 'lucide-react';

export const WhyChooseTurado: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-6 h-6 text-[#D4AF37]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />;
      case 'Droplets': return <Droplets className="w-6 h-6 text-[#D4AF37]" />;
      case 'Feather': return <Feather className="w-6 h-6 text-[#D4AF37]" />;
      case 'Award': return <Award className="w-6 h-6 text-[#D4AF37]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-[#D4AF37]" />;
      default: return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="features" className="py-24 bg-[#111111] relative overflow-hidden border-t border-[#D4AF37]/10">
      
      {/* Background Accent Lines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Uncompromising Excellence</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Why Choose TURADO?
          </h2>
          <p className="text-neutral-300 text-sm font-light leading-relaxed">
            Every TURADO timepiece is engineered to exceed international horology benchmarks, blending artisanal hand finishing with military-grade durability.
          </p>
        </div>

        {/* 6 Feature Icon Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TURADO_FEATURES.map((feat) => (
            <div
              key={feat.id}
              className="p-8 rounded-2xl bg-[#1C1C1C] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-300 text-left group hover:-translate-y-1 shadow-xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#111111] border border-[#D4AF37]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                {getIcon(feat.iconName)}
              </div>
              
              <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                {feat.title}
              </h3>
              
              <p className="text-neutral-400 text-xs font-light leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
