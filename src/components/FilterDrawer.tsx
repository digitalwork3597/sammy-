import React, { useState, useEffect } from 'react';
import { X, Check, SlidersHorizontal, RefreshCw, ChevronDown } from 'lucide-react';

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  strap: string;
  material: string;
  dialColor: string;
  movement: string;
  waterResistance: string;
  availabilityOnly: boolean;
  isNewArrivalOnly: boolean;
  isBestSellerOnly: boolean;
}

export const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  minPrice: 0,
  maxPrice: 200000,
  strap: 'All',
  material: 'All',
  dialColor: 'All',
  movement: 'All',
  waterResistance: 'All',
  availabilityOnly: false,
  isNewArrivalOnly: false,
  isBestSellerOnly: false,
};

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApplyFilters: (newFilters: FilterState) => void;
  onResetFilters: () => void;
  totalResultsCount: number;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  filters,
  onApplyFilters,
  onResetFilters,
  totalResultsCount,
}) => {
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters, isOpen]);

  if (!isOpen) return null;

  const categories = ['All', 'Luxury Watches', 'Classic Watches', 'Sports Watches', 'Smart Watches', 'New Arrivals'];
  const strapOptions = ['All', 'Stainless Steel Mesh', 'Alligator Leather', 'Italian Calfskin', 'Fluororubber', '18K Yellow Gold'];
  const materialOptions = ['All', '316L Stainless Steel', '18K Yellow Gold', '18K Rose Gold', 'Grade 5 Titanium', 'Platinum 950'];
  const dialColors = ['All', 'Emerald Green', 'Deep Ocean Blue', 'Crimson', 'Gold', 'Black', 'White', 'Silver'];
  const movementOptions = ['All', 'Automatic Caliber', 'TURADO Co-Axial Automatic Caliber', 'Precision Quartz', 'Flying Tourbillon', 'Grand Skeleton', 'Hybrid Smart Engine'];

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleReset = () => {
    setLocalFilters(DEFAULT_FILTERS);
    onResetFilters();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#161616] border-l border-[#D4AF37]/30 text-white flex flex-col shadow-2xl">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#111111]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                <SlidersHorizontal className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white">Refine Timepieces</h3>
                <p className="text-[11px] text-neutral-400">Filter TURADO collection specifications</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Options Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
            
            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider block">
                Watch Category
              </label>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setLocalFilters({ ...localFilters, category: cat })}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-all text-left flex items-center justify-between border ${
                      localFilters.category === cat
                        ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37]'
                        : 'bg-black/40 border-white/10 text-neutral-300 hover:border-white/30'
                    }`}
                  >
                    <span>{cat}</span>
                    {localFilters.category === cat && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
                  Maximum Price
                </label>
                <span className="text-xs font-serif font-bold text-white">
                  ₹{localFilters.maxPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min={20000}
                max={200000}
                step={5000}
                value={localFilters.maxPrice}
                onChange={(e) => setLocalFilters({ ...localFilters, maxPrice: Number(e.target.value) })}
                className="w-full accent-[#D4AF37] bg-neutral-800 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-400">
                <span>₹20,000</span>
                <span>₹2,000,000+</span>
              </div>
            </div>

            {/* Strap Type */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider block">
                Strap & Bracelet Material
              </label>
              <select
                value={localFilters.strap}
                onChange={(e) => setLocalFilters({ ...localFilters, strap: e.target.value })}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {strapOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-neutral-900 text-white">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Case Material */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider block">
                Case Material
              </label>
              <select
                value={localFilters.material}
                onChange={(e) => setLocalFilters({ ...localFilters, material: e.target.value })}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {materialOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-neutral-900 text-white">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Dial Colour */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider block">
                Dial Colour
              </label>
              <div className="flex flex-wrap gap-2">
                {dialColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setLocalFilters({ ...localFilters, dialColor: color })}
                    className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
                      localFilters.dialColor === color
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37] font-bold'
                        : 'bg-black/40 border-white/10 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Movement */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider block">
                Caliber & Movement Type
              </label>
              <select
                value={localFilters.movement}
                onChange={(e) => setLocalFilters({ ...localFilters, movement: e.target.value })}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {movementOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-neutral-900 text-white">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Checkbox Toggles */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <label className="flex items-center gap-3 cursor-pointer text-xs text-neutral-300">
                <input
                  type="checkbox"
                  checked={localFilters.isNewArrivalOnly}
                  onChange={(e) => setLocalFilters({ ...localFilters, isNewArrivalOnly: e.target.checked })}
                  className="rounded border-white/20 bg-black text-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <span>Show New Arrivals Only</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer text-xs text-neutral-300">
                <input
                  type="checkbox"
                  checked={localFilters.isBestSellerOnly}
                  onChange={(e) => setLocalFilters({ ...localFilters, isBestSellerOnly: e.target.checked })}
                  className="rounded border-white/20 bg-black text-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <span>Show Best Sellers Only</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer text-xs text-neutral-300">
                <input
                  type="checkbox"
                  checked={localFilters.availabilityOnly}
                  onChange={(e) => setLocalFilters({ ...localFilters, availabilityOnly: e.target.checked })}
                  className="rounded border-white/20 bg-black text-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <span>In Stock & Ready for Immediate Dispatch</span>
              </label>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-white/10 bg-[#111111] flex gap-3">
            <button
              onClick={handleReset}
              className="flex-1 py-3 rounded-xl border border-white/20 text-neutral-300 hover:text-white hover:border-white/40 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              onClick={handleApply}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#AA7C11] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/20 hover:opacity-95"
            >
              Apply ({totalResultsCount})
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
