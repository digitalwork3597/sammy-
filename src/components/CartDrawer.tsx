import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles, ShieldCheck, Tag } from 'lucide-react';
import { CartItem } from '../types';
import { TuradoWatchImage } from './TuradoWatchImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: (discountAmount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // decimal 0.1 for 10%
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + item.watch.price * item.quantity, 0);
  const discountAmount = subtotal * appliedDiscount;
  const grandTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'TURADO2026' || promoCode.trim().toUpperCase() === 'VIP10') {
      setAppliedDiscount(0.1);
      setPromoSuccess('10% VIP Privilege Discount Applied!');
      setPromoError('');
    } else {
      setPromoError('Invalid privilege code. Use CHRONOX2026 for 10% off.');
      setPromoSuccess('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm animate-in fade-in duration-300"
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-900 border-l border-amber-500/20 text-left flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
          
          {/* Drawer Header */}
          <div className="px-6 py-5 bg-neutral-950 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h3 className="font-serif font-bold text-white text-lg">
                Your Timepiece Reserve ({cartItems.length})
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4 text-neutral-400">
                <ShoppingBag className="w-12 h-12 mx-auto text-neutral-600 stroke-1" />
                <p className="text-sm font-light">Your luxury cart is currently empty.</p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider hover:bg-amber-500/20"
                >
                  Explore Timepieces
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-neutral-950 p-4 rounded-2xl border border-white/10 flex gap-4 items-center relative group"
                >
                  <TuradoWatchImage
                    src={item.watch.image}
                    alt={item.watch.name}
                    className="w-16 h-16 object-cover rounded-xl border border-white/10 bg-neutral-900 shrink-0 overflow-hidden"
                    containerClassName="relative w-16 h-16 rounded-xl border border-white/10 bg-neutral-900 shrink-0 overflow-hidden"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="font-serif font-bold text-sm text-white truncate">
                      {item.watch.name}
                    </h4>

                    <div className="text-xs text-amber-400 font-semibold">
                      ₹{item.watch.price.toLocaleString('en-IN')}
                    </div>

                    {item.engravingText && (
                      <div className="text-[10px] text-amber-300/90 italic truncate">
                        Engraved: "{item.engravingText}"
                      </div>
                    )}

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 pt-1">
                      <div className="flex items-center border border-white/10 rounded-lg bg-neutral-900 text-xs text-white">
                        <button
                          onClick={() => onUpdateQuantity(idx, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 hover:text-amber-400"
                        >
                          -
                        </button>
                        <span className="px-2 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                          className="px-2 py-0.5 hover:text-amber-400"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(idx)}
                        className="text-neutral-500 hover:text-rose-400 p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>

          {/* Drawer Footer: Promo & Totals */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-neutral-950 border-t border-white/10 space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-1">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Privilege Code (TURADO2026)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 bg-neutral-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white uppercase placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold rounded-xl hover:bg-amber-500/30"
                  >
                    Apply
                  </button>
                </div>
                {promoSuccess && <p className="text-[10px] text-emerald-400">{promoSuccess}</p>}
                {promoError && <p className="text-[10px] text-rose-400">{promoError}</p>}
              </form>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-neutral-300 border-t border-white/5 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>VIP Privilege Discount (10%)</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-neutral-400">
                  <span>Insured Express Delivery</span>
                  <span className="text-amber-400 font-semibold">Complimentary</span>
                </div>

                <div className="flex justify-between text-base font-serif font-bold text-white pt-2 border-t border-white/10">
                  <span>Grand Total</span>
                  <span className="text-amber-400">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Proceed to Checkout Button */}
              <button
                onClick={() => {
                  onProceedToCheckout(discountAmount);
                  onClose();
                }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 text-neutral-950 font-extrabold uppercase tracking-wider text-xs shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                id="cart-checkout-btn"
              >
                <span>Proceed to VIP Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
