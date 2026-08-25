import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ShoppingBag, 
  Eye, 
  Sparkles, 
  Pause, 
  Play, 
  CheckCircle2, 
  Award, 
  Truck, 
  ShieldCheck 
} from 'lucide-react';
import { WATCHES } from '../data/watches';
import { Watch } from '../types';
import { TuradoWatchImage } from './TuradoWatchImage';

interface HeroProps {
  onOpenConcierge: () => void;
  onSelectWatch: (watchId: string) => void;
  onAddToCart?: (watch: Watch) => void;
}

export interface HeroSlide {
  id: string;
  badge: string;
  name: string;
  price: number;
  formattedPrice: string;
  tagline: string;
  description: string;
  image: string;
  specs: string[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'turado-sovereign-tourbillon',
    badge: 'Luxury Collection',
    name: 'TURADO Sovereign Royal Gold Tourbillon',
    price: 89999,
    formattedPrice: '₹89,999',
    tagline: 'The Crown Jewel of TURADO Engineering',
    description: 'The Crown Jewel of TURADO Engineering',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1200',
    specs: ['18K Solid Gold', 'Flying Tourbillon', '72h Power Reserve'],
  },
  {
    id: 'turado-legacy-classic',
    badge: 'Luxury Collection',
    name: 'TURADO Legacy Executive Classic',
    price: 24999,
    formattedPrice: '₹24,999',
    tagline: 'Timeless Elegance for the Modern Gentleman',
    description: 'Timeless Elegance for the Modern Gentleman',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1200',
    specs: ['Tuscan Leather', 'Sunburst Guilloché', 'Swiss Caliber'],
  },
  {
    id: 'turado-apex-sport-titanium',
    badge: 'Luxury Collection',
    name: 'TURADO Apex Chrono Titanium Sport',
    price: 34999,
    formattedPrice: '₹34,999',
    tagline: 'Built for Precision and Performance',
    description: 'Built for Precision and Performance',
    image: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&q=80&w=1200',
    specs: ['Grade 5 Titanium', 'Ceramic Bezel', '100m Water Resistant'],
  },
  {
    id: 'turado-midnight-black-auto',
    badge: 'Luxury Collection',
    name: 'TURADO Midnight Black Automatic',
    price: 42999,
    formattedPrice: '₹42,999',
    tagline: 'Bold Luxury for Everyday Excellence',
    description: 'Bold Luxury for Everyday Excellence',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=1200',
    specs: ['Midnight Obsidian', 'Dark PVD Steel', 'Gold Accents'],
  },
  {
    id: 'turado-prestige-moonphase',
    badge: 'Luxury Collection',
    name: 'TURADO Prestige Moonphase',
    price: 74999,
    formattedPrice: '₹74,999',
    tagline: 'Masterpiece Inspired by Celestial Beauty',
    description: 'Masterpiece Inspired by Celestial Beauty',
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1200',
    specs: ['Celestial Moonphase', 'Lapis Lazuli Dial', '18K Yellow Gold'],
  },
  {
    id: 'turado-royal-chrono-steel',
    badge: 'Luxury Collection',
    name: 'TURADO Royal Chronograph Steel',
    price: 39999,
    formattedPrice: '₹39,999',
    tagline: 'Modern Luxury with Powerful Precision',
    description: 'Modern Luxury with Powerful Precision',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=1200',
    specs: ['316L Surgical Steel', 'High-Beat Movement', 'Sunburst Blue Dial'],
  },
];

export const Hero: React.FC<HeroProps> = ({
  onSelectWatch,
  onAddToCart,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);

  const activeSlide = HERO_SLIDES[currentIndex];

  // Auto-play interval: 4 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPrev();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsPaused(false);
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchEndX - touchStartXRef.current;

    if (deltaX > 50) {
      goToPrev();
    } else if (deltaX < -50) {
      goToNext();
    }
    touchStartXRef.current = null;
  };

  const handleBuyNow = (slide: HeroSlide) => {
    const watchObj = WATCHES.find((w) => w.id === slide.id) || {
      id: slide.id,
      name: slide.name,
      tagline: slide.tagline,
      price: slide.price,
      category: 'Luxury Watches',
      image: slide.image,
      description: slide.description,
      inStock: true,
      rating: 5.0,
      reviewCount: 150,
    };
    if (onAddToCart) {
      onAddToCart(watchObj as Watch);
    } else {
      onSelectWatch(slide.id);
    }
  };

  return (
    <section 
      id="home" 
      aria-roledescription="carousel"
      aria-label="TURADO Luxury Watch Carousel"
      className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-12 overflow-hidden bg-[#111111] text-white select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Radial Glow & Dark Marble Lighting */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center transition-all duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000')`
        }}
      ></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/15 rounded-full blur-[140px] pointer-events-none transition-all duration-1000 animate-pulse"></div>

      {/* Slide Navigation Overlay Buttons (Left & Right) */}
      <button
        onClick={goToPrev}
        aria-label="Previous Slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/60 border border-[#D4AF37]/30 text-[#D4AF37] hover:text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:scale-110 active:scale-95 transition-all flex items-center justify-center backdrop-blur-md shadow-xl"
        id="hero-slider-prev-btn"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={goToNext}
        aria-label="Next Slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/60 border border-[#D4AF37]/30 text-[#D4AF37] hover:text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:scale-110 active:scale-95 transition-all flex items-center justify-center backdrop-blur-md shadow-xl"
        id="hero-slider-next-btn"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Carousel Core Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full my-auto py-6 relative z-20">
        
        {/* Active Slide Layout */}
        <div className="grid lg:grid-cols-12 items-center gap-8 lg:gap-12 min-h-[480px]">
          
          {/* Left: Floating Watch Image with Soft Glow & Gentle Float Effect */}
          <div className="lg:col-span-6 flex justify-center items-center relative order-1 lg:order-1">
            
            {/* Soft Ambient Ring Behind Watch */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 animate-pulse"></div>
            
            <div className="relative group max-w-sm sm:max-w-md w-full transition-all duration-700 transform">
              <TuradoWatchImage
                key={activeSlide.id}
                src={activeSlide.image}
                alt={activeSlide.name}
                loading="lazy"
                onClick={() => onSelectWatch(activeSlide.id)}
                className="w-full h-[360px] sm:h-[420px] object-cover rounded-3xl cursor-pointer hover:scale-105 transition-transform"
                containerClassName="relative w-full h-[360px] sm:h-[420px] rounded-3xl shadow-2xl shadow-[#D4AF37]/25 border border-[#D4AF37]/40 overflow-hidden animate-in fade-in zoom-in-95 duration-500"
              />

              {/* Floating Badge on Image */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#111111]/90 border border-[#D4AF37]/40 px-4 py-1.5 rounded-full text-[11px] text-[#D4AF37] font-semibold tracking-wider uppercase flex items-center gap-2 backdrop-blur-md shadow-lg">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping"></span>
                <span>{activeSlide.name}</span>
              </div>
            </div>

          </div>

          {/* Right: Floating Glass Information Card */}
          <div className="lg:col-span-6 order-2 lg:order-2 text-left">
            
            <div 
              key={`card-${activeSlide.id}`}
              className="bg-[#1C1C1C]/90 border border-[#D4AF37]/30 p-6 sm:p-8 rounded-3xl backdrop-blur-xl shadow-2xl shadow-black/80 space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              
              {/* Top Small Badge */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{activeSlide.badge}</span>
                </div>

                {/* Counter / Auto-slide indicator */}
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                  <span className="text-[#D4AF37] font-bold">{String(currentIndex + 1).padStart(2, '0')}</span>
                  <span>/</span>
                  <span>{String(HERO_SLIDES.length).padStart(2, '0')}</span>
                  <button 
                    onClick={() => setIsPaused(!isPaused)} 
                    className="ml-2 text-neutral-400 hover:text-[#D4AF37] transition-colors"
                    title={isPaused ? "Resume Autoplay" : "Pause Autoplay"}
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Watch Name */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
                {activeSlide.name}
              </h2>

              {/* Description */}
              <p className="text-neutral-300 text-sm sm:text-base font-light leading-relaxed">
                {activeSlide.description}
              </p>

              {/* Price in Indian Rupees */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-neutral-400 text-xs font-light uppercase tracking-wider">Price</span>
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#D4AF37]">
                  {activeSlide.formattedPrice}
                </span>
              </div>

              {/* Specs Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {activeSlide.specs.map((spec, i) => (
                  <span 
                    key={i} 
                    className="text-[11px] px-3 py-1 rounded-lg bg-black/50 border border-white/10 text-neutral-300 font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                
                {/* Primary Button: Buy Now */}
                <button
                  onClick={() => handleBuyNow(activeSlide)}
                  className="px-7 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#b8952b] text-black font-extrabold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-[#D4AF37]/20 active:scale-95"
                  id={`hero-buy-now-${activeSlide.id}`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Buy Now</span>
                </button>

                {/* Secondary Button: View Details */}
                <button
                  onClick={() => onSelectWatch(activeSlide.id)}
                  className="px-7 py-3.5 rounded-xl border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 active:scale-95"
                  id={`hero-view-details-${activeSlide.id}`}
                >
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Pagination Controls & Dots Below Slider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-20 flex flex-col items-center gap-3">
        
        {/* Pagination Dots */}
        <div className="flex items-center gap-3">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.name}`}
              className={`transition-all duration-300 rounded-full ${
                currentIndex === index
                  ? 'w-10 h-2.5 bg-[#D4AF37] shadow-lg shadow-[#D4AF37]/50'
                  : 'w-2.5 h-2.5 bg-white/30 hover:bg-[#D4AF37]/60'
              }`}
            />
          ))}
        </div>

        {/* Small Caption below pagination */}
        <p className="text-[11px] text-neutral-400 font-light tracking-wider">
          {activeSlide.tagline}
        </p>

      </div>

      {/* Bottom Trust Badges Bar */}
      <div className="mt-8 border-t border-white/10 pt-6 max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-neutral-300 text-[11px] font-medium uppercase tracking-wider text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>Master Horology</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Award className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>2-Year Global Warranty</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>Insured Courier Delivery</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>Certified Authentic</span>
          </div>
        </div>
      </div>

    </section>
  );
};
