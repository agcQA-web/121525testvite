import { useState } from 'react';
import { X, Heart, Star, MapPin, Users, Bed, Bath, ChevronLeft, ChevronRight } from 'lucide-react';
import { Property } from '@/types/property';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PropertyQuickViewProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
}

export function PropertyQuickView({
  property,
  isOpen,
  onClose,
  onWishlistToggle,
  isWishlisted,
}: PropertyQuickViewProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-x-0 bottom-0 z-50 animate-in slide-in-from-bottom duration-300">
        <div className="bg-background rounded-t-3xl shadow-2xl max-h-[85vh] overflow-hidden">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-glass border-b border-border px-6 py-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold line-clamp-1 flex-1">
              {property.title}
            </h2>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onWishlistToggle(property.id)}
                className="rounded-full hover:scale-110 transition-transform"
              >
                <Heart
                  className={cn(
                    'w-5 h-5 transition-all',
                    isWishlisted ? 'fill-primary text-primary' : 'text-foreground'
                  )}
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full hover:scale-110 transition-transform"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(85vh-80px)]">
            {/* Image Carousel */}
            <div className="relative aspect-[16/9] bg-muted">
              <img
                src={property.images[currentImageIndex]}
                alt={property.title}
                className="w-full h-full object-cover"
              />

              {/* Navigation Buttons */}
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all hover:scale-110"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all hover:scale-110"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-foreground/80 backdrop-blur-sm text-background text-sm font-mono">
                    {currentImageIndex + 1} / {property.images.length}
                  </div>
                </>
              )}
            </div>

            {/* Property Details */}
            <div className="p-6 space-y-6">
              {/* Location & Rating */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-foreground text-foreground" />
                    <span className="font-semibold">{property.rating}</span>
                    <span className="text-muted-foreground">
                      ({property.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-3xl font-bold">
                    ${property.price}
                  </div>
                  <div className="text-sm text-muted-foreground">per night</div>
                </div>
              </div>

              {/* Property Info */}
              <div className="flex items-center gap-6 py-4 border-y border-border">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-muted-foreground" />
                  <span>{property.guests} guests</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-muted-foreground" />
                  <span>{property.bedrooms} bedrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5 text-muted-foreground" />
                  <span>{property.bathrooms} baths</span>
                </div>
              </div>

              {/* Host Info */}
              <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                <Avatar className="w-14 h-14">
                  <AvatarImage src={property.host.avatar} alt={property.host.name} />
                  <AvatarFallback>{property.host.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="font-display font-semibold">
                    Hosted by {property.host.name}
                  </div>
                  {property.host.isSuperhost && (
                    <Badge variant="secondary" className="mt-1">
                      Superhost
                    </Badge>
                  )}
                </div>
              </div>

              {/* Amenities */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-semibold">What this place offers</h3>
                <div className="flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <Badge key={amenity} variant="outline" className="px-4 py-2">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <Button
                  size="lg"
                  className="w-full rounded-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Reserve
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
