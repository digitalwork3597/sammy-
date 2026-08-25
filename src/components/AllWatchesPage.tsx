import React from 'react';
import { Watch } from '../types';
import { CategoryCollectionPage } from './CategoryCollectionPage';
import { heroWatchImg } from '../data/watches';

interface AllWatchesPageProps {
  watches: Watch[];
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onNavigateHome: () => void;
}

const ALL_FILTER_CATEGORIES = [
  'All Watches',
  'Luxury Watches',
  'Classic Watches',
  'Sports Watches',
  'Smart Watches',
] as const;

export const AllWatchesPage: React.FC<AllWatchesPageProps> = ({
  watches,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigateHome,
}) => {
  return (
    <CategoryCollectionPage
      title="All TURADO Watches"
      tagline="COMPLETE HOROLOGICAL COLLECTION"
      description="Explore timeless craftsmanship, premium materials, and modern precision designed for every moment."
      startingPrice="From ₹14,999"
      heroImage={heroWatchImg}
      filterCategories={ALL_FILTER_CATEGORIES}
      watches={watches}
      wishlist={wishlist}
      onToggleWishlist={onToggleWishlist}
      onAddToCart={onAddToCart}
      onQuickView={onQuickView}
      onNavigateHome={onNavigateHome}
    />
  );
};
