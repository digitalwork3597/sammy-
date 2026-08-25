import React from 'react';
import { Watch } from '../types';
import { CategoryCollectionPage } from './CategoryCollectionPage';
import { heroWatchImg } from '../data/watches';

interface OffersPageProps {
  watches: Watch[];
  wishlist: Watch[];
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onNavigateHome: () => void;
}

const OFFERS_FILTER_CATEGORIES = [
  'All Offers',
  'Exclusive Deals',
  'New Arrivals',
  'Best Sellers',
] as const;

export const OffersPage: React.FC<OffersPageProps> = ({
  watches,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigateHome,
}) => {
  // Discounted or featured watches
  const discountedWatches = watches.filter(
    (w) => w.originalPrice || w.discountBadge || w.isNewArrival
  );

  return (
    <CategoryCollectionPage
      title="Special Offers & Privileges"
      tagline="LIMITED TIME HOROLOGICAL ALLOCATIONS"
      description="Enjoy complimentary luxury watch winders, extended 5-year warranties, and promotional price allocations."
      startingPrice="Up to 30% Privilege Discount"
      heroImage={heroWatchImg}
      filterCategories={OFFERS_FILTER_CATEGORIES}
      watches={discountedWatches.length > 0 ? discountedWatches : watches}
      wishlist={wishlist}
      onToggleWishlist={onToggleWishlist}
      onAddToCart={onAddToCart}
      onQuickView={onQuickView}
      onNavigateHome={onNavigateHome}
    />
  );
};
