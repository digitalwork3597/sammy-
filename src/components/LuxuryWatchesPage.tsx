import React from 'react';
import { Watch } from '../types';
import { LUXURY_WATCHES_LIST } from '../data/luxuryWatches';
import { CategoryCollectionPage } from './CategoryCollectionPage';
import { heroWatchImg } from '../data/watches';

interface LuxuryWatchesPageProps {
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onNavigateHome: () => void;
}

const LUXURY_FILTER_CATEGORIES = [
  'All Watches',
  'Tourbillon',
  'Skeleton',
  'Gold & Platinum',
  'Moonphase',
  'Diamond Edition',
  'Automatic',
] as const;

export const LuxuryWatchesPage: React.FC<LuxuryWatchesPageProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigateHome,
}) => {
  return (
    <CategoryCollectionPage
      title="Luxury Watches"
      tagline="EXCEPTIONAL CRAFTSMANSHIP & REFINED LUXURY"
      description="Discover exceptional timepieces crafted with premium materials, refined details, and timeless elegance."
      startingPrice="From ₹31,499"
      heroImage={heroWatchImg}
      filterCategories={LUXURY_FILTER_CATEGORIES}
      watches={LUXURY_WATCHES_LIST}
      wishlist={wishlist}
      onToggleWishlist={onToggleWishlist}
      onAddToCart={onAddToCart}
      onQuickView={onQuickView}
      onNavigateHome={onNavigateHome}
    />
  );
};
