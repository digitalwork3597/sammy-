import React, { useState } from 'react';
import { Tag, Copy, Check, Clock, Sparkles } from 'lucide-react';

export const SpecialOfferBanner: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('TURADO30');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section className="py-16 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Banner Box */}
        <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-r from-[#1C1C1C] via-[#111111] to-[#1C1C1C] border border-[#D4AF37]/40 shadow-2xl">
          
          {/* Subtle Ambient Gold Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
            
            {/* Offer Copy */}
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-widest">
                <Tag className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Exclusive Limited Event</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-white">
                Luxury Is Now Within Reach.
              </h2>

              <p className="text-neutral-300 text-sm font-light leading-relaxed">
                Enjoy <span className="text-[#D4AF37] font-bold">Flat 30% OFF</span> on all flagship collections for a limited period. Includes complimentary insured express delivery and luxury gift boxing.
              </p>

              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>Offer ends in 48 hours • Free global shipping included</span>
              </div>
            </div>

            {/* Promo Code & Action Button */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              
              {/* Promo Code Box */}
              <div className="w-full sm:w-auto bg-black/80 border border-[#D4AF37]/50 rounded-2xl p-3 px-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-widest block">Use Promo Code</span>
                  <span className="font-mono text-lg font-bold text-[#D4AF37] tracking-wider">TURADO30</span>
                </div>
                
                <button
                  onClick={handleCopyCode}
                  className="p-2 rounded-xl bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] transition-colors"
                  title="Copy Coupon Code"
                  id="copy-coupon-btn"
                >
                  {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>

              {/* Shop CTA */}
              <a
                href="#bestsellers"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FFF1B5] via-[#D4AF37] to-[#AA7C11] text-black font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-[#D4AF37]/20 hover:brightness-110 transition-all text-center whitespace-nowrap"
                id="banner-shop-now-btn"
              >
                Shop Now with 30% OFF
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
