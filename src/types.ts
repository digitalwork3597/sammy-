export type MovementType = 'Automatic Caliber' | 'TURADO Co-Axial Automatic Caliber' | 'Flying Tourbillon' | 'Grand Skeleton' | 'Precision Quartz' | 'Hybrid Smart Engine';
export type CaseMaterial = '18K Rose Gold' | '18K Yellow Gold' | 'Platinum 950' | 'Grade 5 Titanium' | '316L Stainless Steel';
export type StrapMaterial = 'Alligator Leather' | 'Italian Calfskin' | 'Stainless Steel Mesh' | 'Fluororubber';

export interface WatchSpec {
  caseDiameter: string;
  caseThickness: string;
  waterResistance: string;
  powerReserve: string;
  jewels?: number;
  frequency?: string;
  crystal: string;
  caseback: string;
}

export interface Watch {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  category: 'Classic Watches' | 'Luxury Watches' | 'Sports Watches' | 'Smart Watches';
  image: string;
  gallery: string[];
  description: string;
  movement: MovementType;
  material: CaseMaterial;
  strap: StrapMaterial;
  dialColor: string;
  inStock: boolean;
  featured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  specs: WatchSpec;
  complications: string[];
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  watch: Watch;
  quantity: number;
  engravingText?: string;
  customBespokeConfig?: {
    material: CaseMaterial;
    dialColor: string;
    strap: StrapMaterial;
    movement: MovementType;
  };
}

export interface ConciergeRecommendation {
  recommendedModelName: string;
  archetype: string;
  explanation: string;
  keyComplications: string[];
  stylingTip: string;
  engravingSuggestion: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  watchName: string;
}
