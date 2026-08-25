import React from 'react';
import { Watch } from '../types';
import { SPORTS_WATCHES_LIST } from '../data/sportsWatches';
import { CategoryCollectionPage } from './CategoryCollectionPage';

interface SportsWatchesPageProps {
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onNavigateHome: () => void;
}

const SPORTS_FILTER_CATEGORIES = [
  'All Watches',
  'Titanium',
  'Chronograph',
  'Diver 300M',
  'Carbon Fiber',
  'Rally Series',
] as const;

export const SportsWatchesPage: React.FC<SportsWatchesPageProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigateHome,
}) => {
  return (
    <CategoryCollectionPage
      title="Sports Watches"
      tagline="RUGGED PERFORMANCE & HIGH VELOCITY"
      description="Built for performance, durability, and adventure with precision features for an active lifestyle."
      startingPrice="From ₹34,999"
      heroImage="https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&q=80&w=1000"
      filterCategories={SPORTS_FILTER_CATEGORIES}
      watches={SPORTS_WATCHES_LIST}
      wishlist={wishlist}
      onToggleWishlist={onToggleWishlist}
      onAddToCart={onAddToCart}
      onQuickView={onQuickView}
      onNavigateHome={onNavigateHome}
    />
  );
};
