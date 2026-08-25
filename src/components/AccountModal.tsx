import React, { useState } from 'react';
import { X, User, ShieldCheck, Package, Heart, LogOut, CheckCircle2, Key } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWishlist?: () => void;
  onOpenCart?: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  onOpenWishlist,
  onOpenCart,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'profile' | 'orders'>('profile');
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#161616] border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden text-white text-left">
        
        {/* Header */}
        <div className="p-6 bg-[#111111] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30">
              <User className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-white">TURADO Client Portal</h3>
              <p className="text-xs text-neutral-400">Exclusive Collector Services & Warranty Vault</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-white/10 bg-[#141414] text-xs font-semibold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 text-center transition-colors border-b-2 ${
              activeTab === 'profile'
                ? 'border-[#D4AF37] text-[#D4AF37]'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Collector Profile
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 text-center transition-colors border-b-2 ${
              activeTab === 'orders'
                ? 'border-[#D4AF37] text-[#D4AF37]'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Orders & Warranty (2)
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-black/40 border border-white/10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#AA7C11] p-[2px]">
                  <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-serif font-bold text-[#D4AF37]">
                    TR
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif font-bold text-base text-white">Turbine Raj</h4>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30">
                      VIP MEMBER
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400">digitalwork3597@gmail.com</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Membership Tier</span>
                  <p className="font-bold text-[#D4AF37]">Sovereign Black Card</p>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Warranty Protection</span>
                  <p className="font-bold text-white">5 Years International</p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-2">
                <button
                  onClick={() => {
                    onClose();
                    if (onOpenWishlist) onOpenWishlist();
                  }}
                  className="w-full p-3 rounded-xl bg-black/40 border border-white/10 hover:border-[#D4AF37]/50 flex items-center justify-between text-xs text-white"
                >
                  <span className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#D4AF37]" />
                    <span>View Saved Wishlist Timepieces</span>
                  </span>
                  <span className="font-bold text-[#D4AF37]">&rarr;</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    if (onOpenCart) onOpenCart();
                  }}
                  className="w-full p-3 rounded-xl bg-black/40 border border-white/10 hover:border-[#D4AF37]/50 flex items-center justify-between text-xs text-white"
                >
                  <span className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#D4AF37]" />
                    <span>Active Shopping Bag</span>
                  </span>
                  <span className="font-bold text-[#D4AF37]">&rarr;</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#D4AF37]">Order #TUR-2026-8891</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    DISPATCHED
                  </span>
                </div>
                <p className="font-serif font-bold text-sm text-white">TURADO Emerald Prestige</p>
                <div className="flex justify-between text-[11px] text-neutral-400">
                  <span>Price: ₹1,24,995</span>
                  <span>Est. Delivery: Tomorrow</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#D4AF37]">Order #TUR-2026-4102</span>
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-bold">
                    DELIVERED
                  </span>
                </div>
                <p className="font-serif font-bold text-sm text-white">TURADO Seamaster Co-Axial Chronometer 300M</p>
                <div className="flex justify-between text-[11px] text-neutral-400">
                  <span>Price: ₹39,999</span>
                  <span>Registered for 5-Yr Warranty</span>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
