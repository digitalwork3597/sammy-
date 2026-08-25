import React, { useEffect, useState, useRef } from 'react';
import { TURADO_STATS } from '../data/watches';
import { Users, Watch, Star, ThumbsUp } from 'lucide-react';

export const AnimatedStats: React.FC = () => {
  const [counts, setCounts] = useState<number[]>(TURADO_STATS.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          TURADO_STATS.forEach((stat, idx) => {
            let start = 0;
            const end = stat.value;
            const duration = 2000;
            const increment = Math.ceil(end / (duration / 30));

            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                start = end;
                clearInterval(timer);
              }
              setCounts((prev) => {
                const next = [...prev];
                next[idx] = start;
                return next;
              });
            }, 30);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Users className="w-6 h-6 text-[#D4AF37]" />;
      case 1: return <Watch className="w-6 h-6 text-[#D4AF37]" />;
      case 2: return <Star className="w-6 h-6 text-[#D4AF37]" />;
      default: return <ThumbsUp className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <section ref={sectionRef} className="py-20 bg-[#111111] relative overflow-hidden border-t border-b border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {TURADO_STATS.map((stat, idx) => (
            <div key={stat.label} className="text-center p-6 bg-[#1C1C1C]/60 rounded-2xl border border-[#D4AF37]/20 shadow-xl">
              <div className="w-12 h-12 mx-auto rounded-xl bg-black border border-[#D4AF37]/30 flex items-center justify-center mb-4">
                {getIcon(idx)}
              </div>
              <div className="text-3xl sm:text-4xl font-serif font-extrabold text-[#D4AF37] mb-1 font-numeric">
                {counts[idx].toLocaleString()}{stat.suffix}
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
