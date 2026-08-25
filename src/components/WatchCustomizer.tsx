import React, { useState } from 'react';
import { Compass, ShoppingBag, Sparkles, Layers } from 'lucide-react';
import { CaseMaterial, MovementType, StrapMaterial, Watch } from '../types';

interface WatchCustomizerProps {
  onAddCustomToCart: (customWatch: Watch, engravingText: string) => void;
}

export const WatchCustomizer: React.FC<WatchCustomizerProps> = ({ onAddCustomToCart }) => {
  const [selectedCase, setSelectedCase] = useState<CaseMaterial>('18K Rose Gold');
  const [selectedDial, setSelectedDial] = useState<string>('Obsidian Skeleton');
  const [selectedMovement, setSelectedMovement] = useState<MovementType>('Flying Tourbillon');
  const [selectedStrap, setSelectedStrap] = useState<StrapMaterial>('Alligator Leather');
  const [engraving, setEngraving] = useState<string>('TURADO • 2026');
  const [activeTab, setActiveTab] = useState<'case' | 'dial' | 'movement' | 'strap' | 'engrave'>('case');

  // Case material price options
  const caseOptions: { name: CaseMaterial; addPrice: number; colorHex: string; desc: string }[] = [
    { name: '18K Rose Gold', addPrice: 30000, colorHex: '#D4AF37', desc: 'Hand-finished 18-karat warm rose gold alloy.' },
    { name: 'Platinum 950', addPrice: 45000, colorHex: '#E5E4E2', desc: 'Precious 950 platinum with mirror-polished chamfers.' },
    { name: 'Grade 5 Titanium', addPrice: 15000, colorHex: '#8A8A8A', desc: 'Aerospace grade titanium, ultra-lightweight and hypoallergenic.' },
    { name: '316L Stainless Steel', addPrice: 10000, colorHex: '#CCCCCC', desc: 'Surgical grade 316L stainless steel with satin brushed finish.' },
  ];

  const dialOptions = [
    { name: 'Obsidian Skeleton', bg: 'bg-neutral-950', accent: '#D4AF37' },
    { name: 'Midnight Sunburst Blue', bg: 'bg-blue-950', accent: '#60A5FA' },
    { name: 'Emerald Imperial Green', bg: 'bg-emerald-950', accent: '#34D399' },
    { name: 'Champagne Sunburst Gold', bg: 'bg-amber-900', accent: '#FBBF24' },
  ];

  const movementOptions: { name: MovementType; addPrice: number; desc: string }[] = [
    { name: 'Flying Tourbillon', addPrice: 45000, desc: '60-second gravity-negating flying tourbillon cage.' },
    { name: 'Grand Skeleton', addPrice: 25000, desc: 'Hand-skeletonized mainplate with transparent sapphire.' },
    { name: 'Automatic Caliber', addPrice: 15000, desc: 'Self-winding mechanical caliber with 70-hour power reserve.' },
    { name: 'Precision Quartz', addPrice: 5000, desc: 'High-frequency quartz oscillator for sub-second precision.' },
  ];

  const strapOptions: { name: StrapMaterial; desc: string }[] = [
    { name: 'Alligator Leather', desc: 'Hand-stitched full-grain Mississippi alligator leather.' },
    { name: 'Italian Calfskin', desc: 'Supple hand-tanned Tuscan calfskin.' },
    { name: 'Stainless Steel Mesh', desc: 'Milanese loop woven from surgical 316L stainless steel.' },
    { name: 'Fluororubber', desc: 'High-density waterproof rubber for modern sports.' },
  ];

  // Base watch price
  const basePrice = 24999;
  const currentCase = caseOptions.find((c) => c.name === selectedCase);
  const currentMovement = movementOptions.find((m) => m.name === selectedMovement);

  const totalPrice = basePrice + (currentCase?.addPrice || 0) + (currentMovement?.addPrice || 0);

  const handleAddToCart = () => {
    const bespokeWatch: Watch = {
      id: `bespoke-${Date.now()}`,
      name: `TURADO Bespoke (${selectedCase})`,
      tagline: `Custom Configured: ${selectedMovement} in ${selectedCase}`,
      price: totalPrice,
      category: 'Luxury Watches',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1000',
      gallery: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1000'],
      description: `Bespoke timepiece personalized by you. Case: ${selectedCase}, Movement: ${selectedMovement}, Dial: ${selectedDial}, Strap: ${selectedStrap}.`,
      movement: selectedMovement,
      material: selectedCase,
      strap: selectedStrap,
      dialColor: selectedDial,
      inStock: true,
      specs: {
        caseDiameter: '42mm',
        caseThickness: '11.5mm',
        waterResistance: '100m / 10 ATM',
        powerReserve: '72 Hours',
        jewels: 35,
        frequency: '28,800 vph',
        crystal: 'Double-Curved Anti-Reflective Sapphire',
        caseback: 'Custom Laser Engraved Sapphire Exhibition',
      },
      complications: [selectedMovement, selectedCase, selectedStrap],
      rating: 5.0,
      reviewCount: 1,
    };

    onAddCustomToCart(bespokeWatch, engraving);
  };


  return (
    <section id="customizer" className="py-20 bg-neutral-950 border-t border-b border-amber-500/20 text-left relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>TURADO Bespoke Studio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Craft Your Timeless Legacy
          </h2>
          <p className="text-neutral-400 text-sm font-light leading-relaxed">
            Configure every component of your mechanical watch. From 18K Rose Gold or Platinum cases to hand-engraved caseback inscriptions.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Watch Visualizer Stage */}
          <div className="lg:col-span-6 bg-neutral-900/80 rounded-3xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between items-center relative overflow-hidden min-h-[460px]">
            
            <div className="w-full flex justify-between items-center text-xs text-neutral-400">
              <span className="uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> Live Render
              </span>
              <span className="bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                100% Swiss Assembled
              </span>
            </div>

            {/* Simulated Watch Frame Render */}
            <div className="relative my-8 flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
              
              {/* Outer Glow Halo */}
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-30 transition-colors duration-500"
                style={{ backgroundColor: currentCase?.colorHex || '#D4AF37' }}
              ></div>

              {/* Case Bezel Graphic Representation */}
              <div
                className="w-full h-full rounded-full p-6 border-8 flex items-center justify-center shadow-2xl transition-all duration-500 relative"
                style={{
                  borderColor: currentCase?.colorHex || '#D4AF37',
                  backgroundColor: '#0A0A0A',
                }}
              >
                {/* Dial Face */}
                <div
                  className={`w-full h-full rounded-full border border-white/20 flex flex-col items-center justify-center p-4 relative overflow-hidden transition-all duration-500 ${
                    dialOptions.find((d) => d.name === selectedDial)?.bg || 'bg-neutral-950'
                  }`}
                >
                  {/* Dial Markers */}
                  <div className="absolute inset-2 rounded-full border border-dashed border-amber-500/30 opacity-60"></div>
                  
                  {/* Hands */}
                  <div className="w-1 h-20 bg-amber-400 rounded-full absolute -top-2 animate-pulse origin-bottom shadow-lg"></div>
                  <div className="w-1.5 h-14 bg-white rounded-full absolute origin-bottom rotate-45 shadow-lg"></div>

                  <span className="text-[11px] font-serif font-bold text-amber-400 tracking-widest z-10">
                    TURADO
                  </span>

                  <span className="text-[8px] uppercase tracking-wider text-neutral-400 mt-8 z-10 font-mono">
                    {selectedMovement}
                  </span>

                  {/* Engraving Preview Badge */}
                  {engraving && (
                    <div className="absolute bottom-3 text-[8px] font-serif text-amber-300/80 tracking-widest italic border-t border-amber-500/20 pt-1">
                      "{engraving}"
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* Configured Summary Badge */}
            <div className="w-full bg-neutral-950/80 p-4 rounded-2xl border border-white/10 flex flex-wrap justify-between items-center gap-4 text-xs">
              <div>
                <span className="text-neutral-400 block text-[10px]">Total Investment</span>
                <span className="text-2xl font-serif font-bold text-amber-400">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="text-right">
                <span className="text-neutral-400 block text-[10px]">Estimated Delivery</span>
                <span className="text-neutral-200 font-semibold">14 Business Days</span>
              </div>
            </div>

          </div>

          {/* Right Column: Customizer Selector Controls */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Control Tabs */}
            <div className="flex border-b border-white/10 overflow-x-auto pb-2 gap-2 text-xs font-semibold uppercase tracking-wider">
              {(['case', 'dial', 'movement', 'strap', 'engrave'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl transition-all capitalize whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-amber-500 text-neutral-950 font-bold'
                      : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* TAB 1: Case Selection */}
            {activeTab === 'case' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <h3 className="text-sm font-semibold uppercase text-amber-400 tracking-wider">
                  Select Case Material
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {caseOptions.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedCase(c.name)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        selectedCase === c.name
                          ? 'border-amber-400 bg-amber-500/10 text-white'
                          : 'border-white/10 bg-neutral-900 hover:border-white/20 text-neutral-300'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-serif font-bold text-sm">{c.name}</span>
                        <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: c.colorHex }}></span>
                      </div>
                      <p className="text-xs text-neutral-400 font-light mb-2">{c.desc}</p>
                      <span className="text-xs text-amber-400 font-semibold">
                        +₹{c.addPrice.toLocaleString('en-IN')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: Dial Selection */}
            {activeTab === 'dial' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <h3 className="text-sm font-semibold uppercase text-amber-400 tracking-wider">
                  Select Dial Face
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {dialOptions.map((d) => (
                    <button
                      key={d.name}
                      onClick={() => setSelectedDial(d.name)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        selectedDial === d.name
                          ? 'border-amber-400 bg-amber-500/10 text-white'
                          : 'border-white/10 bg-neutral-900 text-neutral-300'
                      }`}
                    >
                      <span className="font-serif font-bold text-sm block mb-1">{d.name}</span>
                      <span className="text-xs text-neutral-400">Sunburst Guilloché Finish</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: Movement Selection */}
            {activeTab === 'movement' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <h3 className="text-sm font-semibold uppercase text-amber-400 tracking-wider">
                  Select Mechanical Caliber
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {movementOptions.map((m) => (
                    <button
                      key={m.name}
                      onClick={() => setSelectedMovement(m.name)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        selectedMovement === m.name
                          ? 'border-amber-400 bg-amber-500/10 text-white'
                          : 'border-white/10 bg-neutral-900 text-neutral-300'
                      }`}
                    >
                      <span className="font-serif font-bold text-sm block mb-1">{m.name}</span>
                      <p className="text-xs text-neutral-400 font-light mb-2">{m.desc}</p>
                      <span className="text-xs text-amber-400 font-semibold">
                        +₹{m.addPrice.toLocaleString('en-IN')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: Strap Selection */}
            {activeTab === 'strap' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <h3 className="text-sm font-semibold uppercase text-amber-400 tracking-wider">
                  Select Strap & Clasp
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {strapOptions.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => setSelectedStrap(s.name)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        selectedStrap === s.name
                          ? 'border-amber-400 bg-amber-500/10 text-white'
                          : 'border-white/10 bg-neutral-900 text-neutral-300'
                      }`}
                    >
                      <span className="font-serif font-bold text-sm block mb-1">{s.name}</span>
                      <p className="text-xs text-neutral-400 font-light">{s.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: Engraving */}
            {activeTab === 'engrave' && (
              <div className="space-y-4 bg-neutral-900 p-6 rounded-2xl border border-white/10 animate-in fade-in duration-200">
                <h3 className="text-sm font-semibold uppercase text-amber-400 tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Custom Caseback Laser Inscription
                </h3>

                <p className="text-xs text-neutral-400 leading-relaxed font-light">
                  Your custom inscription will be laser engraved onto the sapphire exhibition caseback rim in high-definition cursive script.
                </p>

                <input
                  type="text"
                  maxLength={35}
                  value={engraving}
                  onChange={(e) => setEngraving(e.target.value)}
                  placeholder="e.g. In Aeternum • 2026"
                  className="w-full bg-neutral-950 border border-amber-500/30 rounded-xl p-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 font-serif"
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  {['Carpe Diem', 'Vincit Qui Se Vincit', 'Legacy • 2026', 'Forever Yours'].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setEngraving(preset)}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-amber-400 text-neutral-300"
                    >
                      "{preset}"
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add Custom Watch to Cart */}
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 text-neutral-950 font-extrabold uppercase tracking-wider text-xs shadow-xl shadow-amber-500/20 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                id="customizer-add-cart-btn"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Bespoke Watch To Cart (₹{totalPrice.toLocaleString('en-IN')})</span>
              </button>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
