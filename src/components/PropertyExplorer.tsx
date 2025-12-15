import { useState, useMemo } from 'react';
import { Map, Grid3x3, Layers } from 'lucide-react';
import { Property, PropertyFilters, ViewMode } from '@/types/property';
import { mockProperties } from '@/data/mockProperties';
import { FilterBar } from './FilterBar';
import { PropertyGrid } from './PropertyGrid';
import { MapView } from './MapView';
import { PropertyQuickView } from './PropertyQuickView';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function PropertyExplorer() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [wishlistedIds, setWishlistedIds] = useState<Set<string>>(new Set());
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [displayCount, setDisplayCount] = useState(8);

  // Filter properties based on active filters
  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Location filter
      if (filters.location) {
        const locationMatch = property.location
          .toLowerCase()
          .includes(filters.location.toLowerCase());
        if (!locationMatch) return false;
      }

      // Guests filter
      if (filters.guests && property.guests < filters.guests) {
        return false;
      }

      // Property type filter
      if (filters.propertyType && filters.propertyType.length > 0) {
        if (!filters.propertyType.includes(property.propertyType)) {
          return false;
        }
      }

      // Price range filter
      if (filters.priceRange) {
        if (
          property.price < filters.priceRange.min ||
          property.price > filters.priceRange.max
        ) {
          return false;
        }
      }

      // Amenities filter
      if (filters.amenities && filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every((amenity) =>
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    });
  }, [filters]);

  const displayedProperties = filteredProperties.slice(0, displayCount);

  const handleWishlistToggle = (propertyId: string) => {
    setWishlistedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  const handleLoadMore = () => {
    setDisplayCount((prev) => Math.min(prev + 8, filteredProperties.length));
  };

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleViewModeToggle = () => {
    setViewMode((prev) => (prev === 'map' ? 'grid' : 'map'));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Filter Bar */}
      <FilterBar filters={filters} onFiltersChange={setFilters} />

      {/* Main Content */}
      <div className="relative">
        {viewMode === 'grid' ? (
          // Grid View
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="font-display text-3xl font-bold mb-2">
                  Explore Amazing Stays
                </h1>
                <p className="text-muted-foreground">
                  {filteredProperties.length} properties available
                </p>
              </div>
              <Button
                variant="outline"
                onClick={handleViewModeToggle}
                className="rounded-full gap-2 h-12 px-6"
              >
                <Map className="w-4 h-4" />
                Show Map
              </Button>
            </div>

            <PropertyGrid
              properties={displayedProperties}
              onPropertyClick={handlePropertyClick}
              onWishlistToggle={handleWishlistToggle}
              wishlistedIds={wishlistedIds}
              isLoading={false}
              onLoadMore={
                displayCount < filteredProperties.length ? handleLoadMore : undefined
              }
            />
          </div>
        ) : (
          // Map View (60/40 split)
          <div className="flex h-[calc(100vh-80px)]">
            {/* Map Section (60%) */}
            <div className="w-[60%] relative">
              <MapView
                properties={filteredProperties}
                onPropertyClick={handlePropertyClick}
              />
              <Button
                variant="outline"
                onClick={handleViewModeToggle}
                className="absolute top-4 left-4 rounded-full gap-2 h-12 px-6 bg-background/90 backdrop-blur-sm shadow-lg z-10"
              >
                <Grid3x3 className="w-4 h-4" />
                Show Grid
              </Button>
            </div>

            {/* Property List Section (40%) */}
            <div className="w-[40%] overflow-y-auto bg-background border-l border-border">
              <div className="p-6">
                <div className="mb-6">
                  <h2 className="font-display text-2xl font-bold mb-2">
                    {filteredProperties.length} Properties
                  </h2>
                  <p className="text-muted-foreground">
                    Explore properties on the map
                  </p>
                </div>

                <div className="space-y-4">
                  {displayedProperties.map((property) => (
                    <div
                      key={property.id}
                      onClick={() => handlePropertyClick(property)}
                      className="flex gap-4 p-4 rounded-lg border border-border hover:border-foreground/20 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-32 h-24 object-cover rounded-lg group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-semibold line-clamp-1 mb-1">
                          {property.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                          {property.location}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">⭐ {property.rating}</span>
                          <span className="font-semibold">
                            ${property.price}/night
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {displayCount < filteredProperties.length && (
                  <Button
                    onClick={handleLoadMore}
                    variant="outline"
                    className="w-full mt-6 rounded-full h-12"
                  >
                    Load More Properties
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Property Quick View Modal */}
      {selectedProperty && (
        <PropertyQuickView
          property={selectedProperty}
          isOpen={!!selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onWishlistToggle={handleWishlistToggle}
          isWishlisted={wishlistedIds.has(selectedProperty.id)}
        />
      )}

      {/* View Mode Toggle FAB (Mobile) */}
      <Button
        onClick={handleViewModeToggle}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full h-14 px-6 gap-2 shadow-2xl bg-foreground text-background hover:bg-foreground/90 md:hidden z-40"
      >
        {viewMode === 'grid' ? (
          <>
            <Map className="w-5 h-5" />
            Map
          </>
        ) : (
          <>
            <Layers className="w-5 h-5" />
            List
          </>
        )}
      </Button>
    </div>
  );
}
