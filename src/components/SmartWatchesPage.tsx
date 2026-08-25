import React from 'react';
import { Watch } from '../types';
import { SMART_WATCHES_LIST } from '../data/smartWatches';
import { CategoryCollectionPage } from './CategoryCollectionPage';

interface SmartWatchesPageProps {
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onNavigateHome: () => void;
}

const SMART_FILTER_CATEGORIES = [
  'All Watches',
  'AMOLED Touch',
  'Hybrid Smart',
  'Titanium Smart',
  'Rose Gold Smart',
  'Cellular Edition',
] as const;

export const SmartWatchesPage: React.FC<SmartWatchesPageProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigateHome,
}) => {
  return (
    <CategoryCollectionPage
      title="Smart Watches"
      tagline="CONNECTED INTELLIGENCE & PRECISION"
      description="Experience smart technology, fitness tracking, seamless connectivity, and modern style."
      startingPrice="From ₹19,999"
      heroImage="https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&q=80&w=1000"
      filterCategories={SMART_FILTER_CATEGORIES}
      watches={SMART_WATCHES_LIST}
      wishlist={wishlist}
      onToggleWishlist={onToggleWishlist}
      onAddToCart={onAddToCart}
      onQuickView={onQuickView}
      onNavigateHome={onNavigateHome}
    />
  );
};
