import { useEffect, useRef, useState } from 'react';
import { Property } from '@/types/property';
import { PropertyCard } from './PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';

interface PropertyGridProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
  onWishlistToggle: (propertyId: string) => void;
  wishlistedIds: Set<string>;
  isLoading?: boolean;
  onLoadMore?: () => void;
}

export function PropertyGrid({
  properties,
  onPropertyClick,
  onWishlistToggle,
  wishlistedIds,
  isLoading = false,
  onLoadMore,
}: PropertyGridProps) {
  const observerTarget = useRef<HTMLDivElement>(null);
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>([]);

  useEffect(() => {
    // Stagger animation for property cards
    properties.forEach((property, index) => {
      setTimeout(() => {
        setDisplayedProperties((prev) => {
          if (prev.find((p) => p.id === property.id)) return prev;
          return [...prev, property];
        });
      }, index * 50);
    });
  }, [properties]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && onLoadMore && !isLoading) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [onLoadMore, isLoading]);

  return (
    <div className="space-y-8">
      {/* Property Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayedProperties.map((property, index) => (
          <div
            key={property.id}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            style={{ animationDelay: `${(index % 8) * 50}ms` }}
          >
            <PropertyCard
              property={property}
              onWishlistToggle={onWishlistToggle}
              isWishlisted={wishlistedIds.has(property.id)}
              onClick={() => onPropertyClick(property)}
            />
          </div>
        ))}

        {/* Skeleton Loading Cards */}
        {isLoading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="space-y-3">
              <Skeleton className="aspect-[4/3] w-full rounded-lg animate-shimmer" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4 animate-shimmer" />
                <Skeleton className="h-4 w-1/2 animate-shimmer" />
                <Skeleton className="h-4 w-2/3 animate-shimmer" />
              </div>
            </div>
          ))}
      </div>

      {/* Infinite Scroll Trigger */}
      <div ref={observerTarget} className="h-4" />

      {/* No Results */}
      {!isLoading && displayedProperties.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">
            No properties found matching your filters.
          </p>
          <p className="text-muted-foreground mt-2">
            Try adjusting your search criteria.
          </p>
        </div>
      )}
    </div>
  );
}
