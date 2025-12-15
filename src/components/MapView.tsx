import { useState } from 'react';
import { Property } from '@/types/property';
import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MapViewProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

export function MapView({ properties, onPropertyClick }: MapViewProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-muted/30 to-muted/10 rounded-lg overflow-hidden">
      {/* Map Placeholder with Grid */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Property Markers */}
      <div className="absolute inset-0 p-8">
        {properties.map((property, index) => {
          // Distribute markers across the map area
          const x = ((index * 37) % 80) + 10; // Pseudo-random X position
          const y = ((index * 53) % 70) + 10; // Pseudo-random Y position

          return (
            <div
              key={property.id}
              className="absolute transition-all duration-300 cursor-pointer"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              onMouseEnter={() => setHoveredId(property.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onPropertyClick(property)}
            >
              {/* Marker */}
              <div
                className={cn(
                  'relative transition-all duration-300',
                  hoveredId === property.id && 'scale-110 z-10'
                )}
              >
                {/* Price Badge */}
                <div
                  className={cn(
                    'px-3 py-1.5 rounded-full font-semibold text-sm shadow-lg transition-all duration-300',
                    hoveredId === property.id
                      ? 'bg-foreground text-background scale-110'
                      : 'bg-background text-foreground'
                  )}
                >
                  ${property.price}
                </div>

                {/* Hover Card */}
                {hoveredId === property.id && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-background rounded-lg shadow-xl border border-border overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-20">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-3 space-y-1">
                      <h4 className="font-display font-semibold text-sm line-clamp-1">
                        {property.title}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {property.location}
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-muted-foreground">
                          ⭐ {property.rating} ({property.reviewCount})
                        </span>
                        <span className="font-semibold text-sm">
                          ${property.price}/night
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Pin Icon (shown on hover) */}
                {hoveredId === property.id && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 text-foreground">
                    <MapPin className="w-5 h-5 fill-current" />
                  </div>
                )}
              </div>

              {/* Pulse Animation */}
              {hoveredId === property.id && (
                <div className="absolute inset-0 -z-10">
                  <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Map Controls Placeholder */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button className="p-2 bg-background rounded-lg shadow-lg hover:bg-muted transition-colors">
          <span className="text-xl">+</span>
        </button>
        <button className="p-2 bg-background rounded-lg shadow-lg hover:bg-muted transition-colors">
          <span className="text-xl">−</span>
        </button>
      </div>

      {/* Map Attribution */}
      <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-background/90 backdrop-blur-sm rounded-lg text-xs text-muted-foreground">
        Interactive Map View
      </div>
    </div>
  );
}
