import { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { Property } from '@/types/property';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
  onClick: () => void;
}

export function PropertyCard({ property, onWishlistToggle, isWishlisted, onClick }: PropertyCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWishlistToggle(property.id);
  };

  return (
    <div
      className={cn(
        'group cursor-pointer transition-all duration-300',
        'hover:scale-[1.02] hover:shadow-lg',
        isHovered && 'shadow-lg'
      )}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-3">
        <img
          src={property.images[imageIndex]}
          alt={property.title}
          className={cn(
            'w-full h-full object-cover transition-transform duration-500',
            isHovered && 'scale-105'
          )}
        />
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <Heart
            className={cn(
              'w-5 h-5 transition-all duration-300',
              isWishlisted ? 'fill-primary text-primary' : 'text-foreground/70'
            )}
          />
        </button>

        {/* Superhost Badge */}
        {property.host.isSuperhost && (
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium">
            Superhost
          </div>
        )}

        {/* Image Navigation Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {property.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setImageIndex(idx);
                }}
                className={cn(
                  'w-1.5 h-1.5 rounded-full transition-all duration-200',
                  idx === imageIndex ? 'bg-white w-4' : 'bg-white/60 hover:bg-white/80'
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="space-y-1">
        {/* Location & Rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-medium text-foreground line-clamp-1 flex-1">
            {property.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-foreground text-foreground" />
            <span className="text-sm font-medium">{property.rating}</span>
            <span className="text-sm text-muted-foreground">({property.reviewCount})</span>
          </div>
        </div>

        {/* Title */}
        <p className="text-sm text-muted-foreground line-clamp-1">
          {property.title}
        </p>

        {/* Property Info */}
        <p className="text-sm text-muted-foreground">
          {property.guests} guests · {property.bedrooms} bedrooms · {property.bathrooms} baths
        </p>

        {/* Price */}
        <div className="pt-1">
          <span className="font-display font-semibold text-foreground">${property.price}</span>
          <span className="text-sm text-muted-foreground"> / night</span>
        </div>
      </div>
    </div>
  );
}
