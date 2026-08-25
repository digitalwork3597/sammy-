import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Watch } from '../types';
import { TuradoWatchImage } from './TuradoWatchImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Watch[];
  onRemoveFromWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm animate-in fade-in duration-300"
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-900 border-l border-amber-500/20 text-left flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
          
          <div className="px-6 py-5 bg-neutral-950 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-amber-400 fill-current" />
              <h3 className="font-serif font-bold text-white text-lg">
                Saved Vault ({wishlist.length})
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlist.length === 0 ? (
              <div className="text-center py-16 space-y-4 text-neutral-400">
                <Heart className="w-12 h-12 mx-auto text-neutral-600 stroke-1" />
                <p className="text-sm font-light">No saved timepieces in your vault.</p>
              </div>
            ) : (
              wishlist.map((watch) => (
                <div
                  key={watch.id}
                  className="bg-neutral-950 p-4 rounded-2xl border border-white/10 flex gap-4 items-center"
                >
                  <TuradoWatchImage
                    src={watch.image}
                    alt={watch.name}
                    className="w-16 h-16 object-cover rounded-xl border border-white/10 bg-neutral-900 overflow-hidden"
                    containerClassName="relative w-16 h-16 rounded-xl border border-white/10 bg-neutral-900 shrink-0 overflow-hidden"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="font-serif font-bold text-sm text-white truncate">
                      {watch.name}
                    </h4>
                    <div className="text-xs text-amber-400 font-semibold">
                      ₹{watch.price.toLocaleString('en-IN')}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => {
                          onAddToCart(watch);
                          onRemoveFromWishlist(watch);
                        }}
                        className="px-3 py-1 bg-amber-500 text-neutral-950 font-bold text-[10px] uppercase rounded-lg hover:bg-amber-400 flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" /> Move to Cart
                      </button>

                      <button
                        onClick={() => onRemoveFromWishlist(watch)}
                        className="p-1 text-neutral-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
