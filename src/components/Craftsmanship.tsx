import React from 'react';
import { Award, ShieldCheck, Cpu, Compass, Sparkles } from 'lucide-react';
import { craftDetailImg } from '../data/watches';
import { TuradoWatchImage } from './TuradoWatchImage';

export const Craftsmanship: React.FC = () => {
  const pillars = [
    {
      icon: Compass,
      title: 'Hand-Polished Anglage',
      desc: 'Every bridge and chamfer is bevelled and polished by master artisans in Le Locle, Switzerland using gentian wood pegs.',
    },
    {
      icon: Award,
      title: 'COSC Chronometer Certified',
      desc: 'Tested for 15 days and nights in five positions and at three different temperatures to ensure -4/+6 seconds daily precision.',
    },
    {
      icon: Cpu,
      title: 'Silicon Silinvar Hairspring',
      desc: 'Immune to magnetic fields up to 15,000 Gauss and temperature fluctuations, delivering unwavering oscillation stability.',
    },
    {
      icon: ShieldCheck,
      title: 'Monocoque Sapphire Crystal',
      desc: 'Crafted from synthetic corundum sapphire with double anti-reflective coating for distortion-free mechanical clarity.',
    },
  ];

  return (
    <section id="craftsmanship" className="py-24 bg-neutral-950 text-left relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Craft Macro Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl shadow-amber-500/10 group">
              <TuradoWatchImage
                src={craftDetailImg}
                alt="TURADO Mechanical Craftsmanship"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                containerClassName="relative w-full h-auto overflow-hidden"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6 p-4 bg-neutral-900/80 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-amber-400 font-bold tracking-widest block">
                    Manufacture Caliber X1
                  </span>
                  <span className="text-xs text-neutral-200 font-serif">
                    288 Components • 35 Jewels • 28,800 vph
                  </span>
                </div>
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
            </div>
          </div>

          {/* Right Column: Pillars of Craftsmanship */}
          <div className="lg:col-span-6 space-y-8">
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Haute Horlogerie Heritage</span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4 leading-tight">
                Engineering <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
                  Micro-Mechanical Art
                </span>
              </h2>

              <p className="text-neutral-400 text-sm font-light leading-relaxed">
                At ChronoX, horology is more than timekeeping—it is an obsession with micro-engineering perfection. Over 180 hours of hand decoration go into every movement.
              </p>
            </div>

            {/* Pillars Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {pillars.map((p, idx) => {
                const IconComp = p.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 bg-neutral-900/60 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-colors space-y-2"
                  >
                    <IconComp className="w-5 h-5 text-amber-400" />
                    <h4 className="font-serif font-bold text-white text-sm">
                      {p.title}
                    </h4>
                    <p className="text-neutral-400 text-xs font-light leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
