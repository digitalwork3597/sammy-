import React from 'react';

export interface TuradoWatchImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  loading?: 'lazy' | 'eager';
  onClick?: (e: React.MouseEvent<HTMLImageElement, MouseEvent>) => void;
  hideOverlay?: boolean;
}

export const TuradoWatchImage: React.FC<TuradoWatchImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative w-full h-full overflow-hidden group/watch',
  referrerPolicy = 'no-referrer',
  loading = 'lazy',
  onClick,
  hideOverlay = true,
}) => {
  return (
    <div className={`relative ${containerClassName}`}>
      {/* Base Watch Image */}
      <img
        src={src}
        alt={alt}
        className={className}
        referrerPolicy={referrerPolicy}
        loading={loading}
        onClick={onClick}
      />

      {!hideOverlay && (
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {/* Subtle Sapphire Glass Glare */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-50 group-hover/watch:opacity-80 transition-opacity duration-500" />
        </div>
      )}
    </div>
  );
};

