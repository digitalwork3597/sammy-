import React from 'react';
import { ShieldCheck, ArrowUp, Instagram, Facebook, Twitter, Linkedin, CreditCard, Lock } from 'lucide-react';

interface FooterProps {
  onNavigateTo?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateTo }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#111111] border-t border-[#D4AF37]/20 text-neutral-400 text-xs text-left pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Top Grid */}
        <div className="grid md:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#AA7C11] via-[#D4AF37] to-[#FFF1B5] p-[1.5px]">
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center border border-[#D4AF37]/30">
                  <span className="font-serif text-[#D4AF37] font-bold text-base">T</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#FFF1B5] via-[#D4AF37] to-[#AA7C11]">
                  TURADO
                </span>
                <span className="text-[8px] uppercase tracking-[0.35em] text-[#D4AF37] font-medium -mt-1">
                  TIMELESS LUXURY
                </span>
              </div>
            </div>

            <p className="text-neutral-300 font-light leading-relaxed max-w-sm">
              TURADO creates high-precision mechanical timepieces engineered with timeless luxury, 18K solid gold, and aerospace titanium. Perfect precision in every second.
            </p>

            <div className="flex items-center gap-2 text-[11px] text-[#D4AF37] font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Official 2-Year International Luxury Warranty</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-[#1C1C1C] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#1C1C1C] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#1C1C1C] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#1C1C1C] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-white uppercase font-bold text-xs tracking-wider">Categories</h4>
            <ul className="space-y-2 font-light text-neutral-300">
              <li>
                <a 
                  href="/categories" 
                  onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/categories'); }} 
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  All Categories
                </a>
              </li>
              <li>
                <a 
                  href="/classic-watches" 
                  onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/classic-watches'); }} 
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Classic Watches
                </a>
              </li>
              <li>
                <a 
                  href="/luxury-watches" 
                  onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/luxury-watches'); }} 
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Luxury Watches
                </a>
              </li>
              <li>
                <a 
                  href="/sports-watches" 
                  onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/sports-watches'); }} 
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Sports Watches
                </a>
              </li>
              <li>
                <a 
                  href="/smart-watches" 
                  onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/smart-watches'); }} 
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Smart Watches
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-white uppercase font-bold text-xs tracking-wider">Customer Support</h4>
            <ul className="space-y-2 font-light text-neutral-300">
              <li><a href="#faq" className="hover:text-[#D4AF37] transition-colors">FAQ & Shipping</a></li>
              <li><a href="#customizer" className="hover:text-[#D4AF37] transition-colors">Bespoke Studio</a></li>
              <li><a href="#features" className="hover:text-[#D4AF37] transition-colors">Warranty Claim</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Contact Concierge</a></li>
            </ul>
          </div>

          {/* Payment Methods & Security */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white uppercase font-bold text-xs tracking-wider">Accepted Payment Methods</h4>
            <p className="text-neutral-300 font-light leading-relaxed">
              We process payments with 256-bit bank level SSL encryption.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-[#1C1C1C] border border-[#D4AF37]/30 text-[#D4AF37] font-semibold flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5" /> VISA / MasterCard
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#1C1C1C] border border-[#D4AF37]/30 text-[#D4AF37] font-semibold flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" /> Apple Pay
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#1C1C1C] border border-[#D4AF37]/30 text-[#D4AF37] font-semibold">
                Crypto / Wire
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-neutral-400">
          <div>
            © {new Date().getFullYear()} TURADO Geneva SA. All rights reserved. Timeless Luxury. Perfect Precision.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#D4AF37]">Privacy Policy</a>
            <a href="#" className="hover:text-[#D4AF37]">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#D4AF37] font-bold hover:underline ml-2"
              id="back-to-top-btn"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

