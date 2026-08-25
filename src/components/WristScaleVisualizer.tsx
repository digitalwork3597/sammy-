import React, { useState } from 'react';
import { Ruler, Check, Info } from 'lucide-react';

export const WristScaleVisualizer: React.FC = () => {
  const [wristCircumference, setWristCircumference] = useState<number>(7.0); // inches
  const [selectedCaseSize, setSelectedCaseSize] = useState<number>(42); // mm

  const sizes = [
    { mm: 39, label: '39mm Vintage Classic', fitDesc: 'Subtle elegance. Ideal for slim wrists under 6.5". Fits neatly under dress shirt cuffs.' },
    { mm: 40, label: '40mm Executive Dress', fitDesc: 'Universal proportions. Standard fit for 6.5" to 7.2" wrists.' },
    { mm: 42, label: '42mm Modern Standard', fitDesc: 'Commanding presence. Perfect for 7.0" to 7.8" wrists with grand complications.' },
    { mm: 44, label: '44mm Sport Apex', fitDesc: 'Bold sports chronograph aesthetic. Best suited for wrists 7.5" and above.' },
  ];

  return (
    <section className="py-16 bg-neutral-900/60 border-t border-b border-white/5 text-left">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-2">
            <Ruler className="w-3.5 h-3.5 text-amber-400" />
            <span>Wrist Fit Inspector</span>
          </div>
          <h3 className="text-3xl font-serif font-bold text-white mb-2">
            Find Your Ideal Case Proportions
          </h3>
          <p className="text-neutral-400 text-xs font-light">
            Compare case diameters against your wrist size to select the perfect lug-to-lug overhang ratio.
          </p>
        </div>

        <div className="bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-amber-500/20 grid md:grid-cols-12 gap-8 items-center">
          
          {/* Controls */}
          <div className="md:col-span-6 space-y-6">
            
            {/* Wrist Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-semibold uppercase text-amber-400 mb-2">
                <span>Wrist Circumference</span>
                <span className="text-white text-sm font-serif">{wristCircumference.toFixed(1)}" ({(wristCircumference * 2.54).toFixed(1)} cm)</span>
              </div>
              <input
                type="range"
                min="5.5"
                max="8.5"
                step="0.1"
                value={wristCircumference}
                onChange={(e) => setWristCircumference(parseFloat(e.target.value))}
                className="w-full accent-amber-400 bg-neutral-900 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 mt-1">
                <span>5.5" (Slender)</span>
                <span>7.0" (Average)</span>
                <span>8.5" (Broad)</span>
              </div>
            </div>

            {/* Case Size Selector */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">
                Select Case Diameter
              </label>
              <div className="grid grid-cols-2 gap-2">
                {sizes.map((s) => (
                  <button
                    key={s.mm}
                    onClick={() => setSelectedCaseSize(s.mm)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      selectedCaseSize === s.mm
                        ? 'border-amber-400 bg-amber-500/10 text-white font-bold'
                        : 'border-white/10 bg-neutral-900 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span className="block text-amber-300 font-serif">{s.mm}mm</span>
                    <span className="text-[10px] text-neutral-400 font-normal line-clamp-1">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Visual Scale Display */}
          <div className="md:col-span-6 bg-neutral-900 p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center space-y-4 text-center">
            
            {/* Dynamic Scaled Graphic */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Wrist Strap Contour */}
              <div
                className="rounded-3xl border-4 border-amber-500/30 bg-neutral-950 flex items-center justify-center transition-all duration-300"
                style={{
                  width: `${Math.min(180, wristCircumference * 22)}px`,
                  height: '110px',
                }}
              >
                {/* Watch Case Circle */}
                <div
                  className="rounded-full border-4 border-amber-400 bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 flex items-center justify-center text-neutral-950 font-bold text-xs shadow-xl transition-all duration-300"
                  style={{
                    width: `${selectedCaseSize * 2.2}px`,
                    height: `${selectedCaseSize * 2.2}px`,
                  }}
                >
                  {selectedCaseSize}mm
                </div>
              </div>
            </div>

            {/* Fit Feedback Box */}
            <div className="text-xs text-neutral-300 font-light max-w-xs">
              <p className="text-amber-300 font-serif font-bold text-sm mb-1">
                {sizes.find((s) => s.mm === selectedCaseSize)?.label}
              </p>
              <p>{sizes.find((s) => s.mm === selectedCaseSize)?.fitDesc}</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
