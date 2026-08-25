import React, { useState } from 'react';
import { X, ShoppingBag, Heart, ShieldCheck, Award, Sparkles, Check, Info } from 'lucide-react';
import { Watch } from '../types';
import { TuradoWatchImage } from './TuradoWatchImage';

interface WatchDetailModalProps {
  watch: Watch | null;
  onClose: () => void;
  onAddToCart: (watch: Watch, engravingText?: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (watch: Watch) => void;
}

export const WatchDetailModal: React.FC<WatchDetailModalProps> = ({
  watch,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  if (!watch) return null;

  const [selectedImage, setSelectedImage] = useState(watch.image);
  const [engravingText, setEngravingText] = useState('');
  const [showEngravingInput, setShowEngravingInput] = useState(false);
  const [aiEngraveLoading, setAiEngraveLoading] = useState(false);
  const [aiEngraveIdeas, setAiEngraveIdeas] = useState<string[]>([]);

  const handleFetchEngravingIdeas = async () => {
    setAiEngraveLoading(true);
    try {
      const res = await fetch('/api/engrave-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient: 'Self', occasion: 'Milestone', theme: 'Luxury' }),
      });
      const data = await res.json();
      if (data.ideas && data.ideas.length > 0) {
        setAiEngraveIdeas(data.ideas);
      }
    } catch (err) {
      setAiEngraveIdeas(['Vincit Qui Se Vincit', 'Tempus Neminem Manet', 'Legacy 2026']);
    } finally {
      setAiEngraveLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col text-left">
        
        {/* Header Bar */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-neutral-950">
          <div className="flex items-center gap-2">
            <span className="bg-[#D4AF37] text-black font-extrabold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
              TURADO GENÈVE
            </span>
            <span className="text-neutral-500">•</span>
            <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              {watch.category}
            </span>
            <span className="text-neutral-500">•</span>
            <span className="text-xs text-neutral-400 font-medium">Ref. {watch.id}</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
            aria-label="Close detail modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 grid md:grid-cols-2 gap-8">
          
          {/* Left Side: Images Gallery */}
          <div className="space-y-4">
            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-neutral-950 border border-white/10 relative">
              <TuradoWatchImage
                src={selectedImage}
                alt={watch.name}
                className="w-full h-full object-cover"
              />
              {watch.limitedEditionCount && (
                <div className="absolute top-3 left-3 bg-amber-500 text-neutral-950 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                  Limited Edition #{watch.limitedEditionCount} Pcs
                </div>
              )}
            </div>

            {/* Gallery Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {watch.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImage === imgUrl ? 'border-amber-400 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <TuradoWatchImage src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Watch Info & Purchasing */}
          <div className="space-y-6">
            
            <div>
              <h2 className="text-3xl font-serif font-bold text-white mb-1">
                {watch.name}
              </h2>
              <p className="text-amber-400 text-sm font-medium tracking-wide">
                {watch.tagline}
              </p>
            </div>

            <div className="text-3xl font-serif font-bold text-amber-400">
              ₹{watch.price.toLocaleString('en-IN')}
            </div>

            <p className="text-neutral-300 text-sm leading-relaxed font-light">
              {watch.description}
            </p>

            {/* Key Specifications Grid */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold mb-3">
                Technical Horology Specs
              </h4>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-white/5">
                  <span className="text-neutral-500 block text-[10px]">Movement</span>
                  <span className="text-neutral-200 font-semibold">{watch.movement}</span>
                </div>
                <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-white/5">
                  <span className="text-neutral-500 block text-[10px]">Power Reserve</span>
                  <span className="text-amber-300 font-semibold">{watch.specs.powerReserve}</span>
                </div>
                <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-white/5">
                  <span className="text-neutral-500 block text-[10px]">Case Diameter</span>
                  <span className="text-neutral-200 font-semibold">{watch.specs.caseDiameter}</span>
                </div>
                <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-white/5">
                  <span className="text-neutral-500 block text-[10px]">Water Resistance</span>
                  <span className="text-neutral-200 font-semibold">{watch.specs.waterResistance}</span>
                </div>
                <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-white/5">
                  <span className="text-neutral-500 block text-[10px]">Jewels / Frequency</span>
                  <span className="text-neutral-200 font-semibold">{watch.specs.jewels} Jewels • {watch.specs.frequency}</span>
                </div>
                <div className="bg-neutral-950/60 p-2.5 rounded-lg border border-white/5">
                  <span className="text-neutral-500 block text-[10px]">Case Crystal</span>
                  <span className="text-neutral-200 font-semibold">{watch.specs.crystal}</span>
                </div>
              </div>
            </div>

            {/* Caseback Custom Engraving Section */}
            <div className="bg-neutral-950/80 p-4 rounded-2xl border border-amber-500/20 space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Bespoke Caseback Engraving (Free)
                </label>
                <button
                  type="button"
                  onClick={() => setShowEngravingInput(!showEngravingInput)}
                  className="text-[11px] text-amber-400 underline font-medium"
                >
                  {showEngravingInput ? 'Hide' : '+ Add Custom Text'}
                </button>
              </div>

              {showEngravingInput && (
                <div className="space-y-2 animate-in fade-in duration-200">
                  <input
                    type="text"
                    maxLength={35}
                    placeholder="e.g. Aeterno Tempore • 2026"
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                    className="w-full bg-neutral-900 border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                  />
                  
                  <div className="flex justify-between items-center text-[10px] text-neutral-400">
                    <span>Max 35 Characters</span>
                    <button
                      type="button"
                      onClick={handleFetchEngravingIdeas}
                      className="text-amber-400 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Sparkles className="w-3 h-3" /> AI Engraving Ideas
                    </button>
                  </div>

                  {aiEngraveIdeas.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {aiEngraveIdeas.map((idea, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setEngravingText(idea)}
                          className="text-[10px] px-2 py-1 bg-amber-500/10 border border-amber-500/30 rounded-md text-amber-300 hover:bg-amber-500/20"
                        >
                          "{idea}"
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Add to Cart & Wishlist Buttons */}
            <div className="flex gap-4 pt-2">
              <button
                onClick={() => {
                  onAddToCart(watch, engravingText);
                  onClose();
                }}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 text-neutral-950 font-extrabold uppercase tracking-wider text-xs shadow-lg shadow-amber-500/30 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                id="modal-add-to-cart-btn"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Reserve Timepiece</span>
              </button>

              <button
                onClick={() => onToggleWishlist(watch)}
                className={`p-4 rounded-xl border transition-all ${
                  isWishlisted
                    ? 'bg-amber-500 text-neutral-950 border-amber-400'
                    : 'bg-neutral-950 text-neutral-300 border-white/10 hover:border-amber-400'
                }`}
                aria-label="Toggle Wishlist"
              >
                <Heart className="w-5 h-5 fill-current" />
              </button>
            </div>

            {/* Guarantee Notice */}
            <div className="flex items-center gap-4 text-[11px] text-neutral-400 border-t border-white/10 pt-4">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-amber-400" /> COSC Certified</span>
              <span className="flex items-center gap-1"><Award className="w-4 h-4 text-amber-400" /> 5-Year Warranty</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
