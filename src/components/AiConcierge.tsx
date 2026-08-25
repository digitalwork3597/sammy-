import React, { useState } from 'react';
import { X, Sparkles, Compass, CheckCircle2, Award, ArrowRight, RefreshCw, Bookmark } from 'lucide-react';
import { ConciergeRecommendation } from '../types';

interface AiConciergeProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWatchByName: (modelName: string) => void;
}

export const AiConcierge: React.FC<AiConciergeProps> = ({
  isOpen,
  onClose,
  onSelectWatchByName,
}) => {
  if (!isOpen) return null;

  const [occasion, setOccasion] = useState('Black Tie Gala / Formal');
  const [attire, setAttire] = useState('Bespoke Tuxedo / Dark Suit');
  const [wristPreference, setWristPreference] = useState('42mm Executive');
  const [styleFocus, setStyleFocus] = useState('Grand Complications / Tourbillon');
  const [question, setQuestion] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<ConciergeRecommendation | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion,
          attire,
          wristPreference,
          styleFocus,
          question,
        }),
      });

      const data = await res.json();
      if (data.success && data.recommendation) {
        setRecommendation(data.recommendation);
      } else if (data.fallback) {
        setRecommendation(data.fallback);
      }
    } catch (err) {
      setRecommendation({
        recommendedModelName: 'ChronoX Royal Tourbillon Mark IV',
        archetype: 'Grand Complication',
        explanation: 'A masterpiece tailored for gala elegance. The floating tourbillon at 6 o’clock provides commanding presence without overwhelming formal attire.',
        keyComplications: ['Flying Tourbillon Cage', '316L Rose Gold Case', '72-Hour Power Reserve'],
        stylingTip: 'Pair with midnight blue velvet cufflinks and dark alligator leather.',
        engravingSuggestion: 'Aeterno Tempore • 2026',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col text-left">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-neutral-950">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            <h3 className="font-serif font-bold text-white text-lg">
              AI Horology Style Concierge
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          
          {!recommendation ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                Provide your style parameters and our Gemini-powered Master Horologist will analyze your aesthetic requirements to match you with the ideal timepiece.
              </p>

              {/* Occasion */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">
                  Primary Wearing Occasion
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Black Tie Gala / Formal">Black Tie Gala / Formal Evening</option>
                  <option value="Executive Boardroom">Executive Boardroom / Daily Luxury</option>
                  <option value="Nautical & Sports">Nautical Yachting & Active Sport</option>
                  <option value="Milestone Celebration">Milestone Anniversary or Legacy Gift</option>
                </select>
              </div>

              {/* Attire */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">
                  Preferred Attire & Palette
                </label>
                <select
                  value={attire}
                  onChange={(e) => setAttire(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Bespoke Tuxedo / Dark Suit">Bespoke Tuxedo / Charcoal Suit</option>
                  <option value="Smart Casual / Cashmere">Smart Casual Blazer & Cashmere</option>
                  <option value="Linen & Nautical Sportswear">Linen & Nautical Sportswear</option>
                  <option value="Avant-Garde Designer">Avant-Garde High-Fashion</option>
                </select>
              </div>

              {/* Wrist Size & Style Focus */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">
                    Case Diameter Focus
                  </label>
                  <select
                    value={wristPreference}
                    onChange={(e) => setWristPreference(e.target.value)}
                    className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="39-40mm Classic">39-40mm Classic Dress</option>
                    <option value="42mm Executive">42mm Executive Standard</option>
                    <option value="43-44mm Sport Bold">43-44mm Sport Bold</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">
                    Mechanical Focus
                  </label>
                  <select
                    value={styleFocus}
                    onChange={(e) => setStyleFocus(e.target.value)}
                    className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Grand Complications / Tourbillon">Flying Tourbillon</option>
                    <option value="Grand Skeleton">Transparent Skeleton</option>
                    <option value="Sport Chronograph">High-Beat Chronograph</option>
                    <option value="Moonphase">Astronomical Moonphase</option>
                  </select>
                </div>
              </div>

              {/* Freeform Prompt */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">
                  Special Notes or Personal Preferences (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Looking for something lightweight in rose gold or titanium..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 text-neutral-950 font-extrabold uppercase tracking-wider text-xs shadow-lg shadow-amber-500/20 hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-neutral-950" />
                    <span>Analyzing Horological Profiles...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Consult AI Horology Advisor</span>
                  </>
                )}
              </button>

            </form>
          ) : (
            /* Recommendation Display */
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
              
              <div className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-2xl space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold bg-amber-500/20 px-2.5 py-1 rounded-full">
                    {recommendation.archetype}
                  </span>
                  <button
                    onClick={() => setRecommendation(null)}
                    className="text-xs text-neutral-400 hover:text-white flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" /> Re-analyze
                  </button>
                </div>

                <h2 className="text-2xl font-serif font-bold text-white">
                  {recommendation.recommendedModelName}
                </h2>

                <p className="text-neutral-200 text-xs font-light leading-relaxed">
                  {recommendation.explanation}
                </p>
              </div>

              {/* Key Complications */}
              <div>
                <h4 className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">
                  Key Mechanical Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {recommendation.keyComplications.map((comp, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-neutral-950 p-2.5 rounded-xl border border-white/5 text-xs text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Styling Tip & Engraving Idea */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-neutral-950 p-4 rounded-2xl border border-white/10 space-y-1">
                  <span className="text-[10px] uppercase text-neutral-400 font-semibold block">Styling Advice</span>
                  <p className="text-xs text-neutral-300 font-light">{recommendation.stylingTip}</p>
                </div>

                <div className="bg-neutral-950 p-4 rounded-2xl border border-amber-500/20 space-y-1">
                  <span className="text-[10px] uppercase text-amber-400 font-semibold block">Suggested Caseback Engraving</span>
                  <p className="text-xs font-serif text-amber-300 italic">"{recommendation.engravingSuggestion}"</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onSelectWatchByName(recommendation.recommendedModelName);
                    onClose();
                  }}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 text-neutral-950 font-extrabold uppercase tracking-wider text-xs shadow-lg shadow-amber-500/20 hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <span>View Recommended Watch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
