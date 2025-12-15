import { useState } from 'react';
import { Search, Calendar, Users, Home, DollarSign, Sparkles } from 'lucide-react';
import { PropertyFilters, PropertyType } from '@/types/property';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  filters: PropertyFilters;
  onFiltersChange: (filters: PropertyFilters) => void;
}

const propertyTypes: { value: PropertyType; label: string }[] = [
  { value: 'entire-home', label: 'Entire Home' },
  { value: 'private-room', label: 'Private Room' },
  { value: 'shared-room', label: 'Shared Room' },
  { value: 'unique-stay', label: 'Unique Stay' },
];

const amenitiesList = [
  'WiFi',
  'Kitchen',
  'Pool',
  'Parking',
  'Air Conditioning',
  'Hot Tub',
  'Gym',
  'Beach Access',
  'Fireplace',
];

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [searchValue, setSearchValue] = useState(filters.location || '');
  const [guestCount, setGuestCount] = useState(filters.guests || 1);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.priceRange?.min || 0,
    filters.priceRange?.max || 1000,
  ]);

  const handleLocationSearch = () => {
    onFiltersChange({ ...filters, location: searchValue });
  };

  const handleGuestChange = (count: number) => {
    setGuestCount(count);
    onFiltersChange({ ...filters, guests: count });
  };

  const handlePropertyTypeToggle = (type: PropertyType) => {
    const currentTypes = filters.propertyType || [];
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter((t) => t !== type)
      : [...currentTypes, type];
    onFiltersChange({ ...filters, propertyType: newTypes });
  };

  const handlePriceChange = (value: number[]) => {
    setPriceRange([value[0], value[1]]);
    onFiltersChange({
      ...filters,
      priceRange: { min: value[0], max: value[1] },
    });
  };

  const handleAmenityToggle = (amenity: string) => {
    const currentAmenities = filters.amenities || [];
    const newAmenities = currentAmenities.includes(amenity)
      ? currentAmenities.filter((a) => a !== amenity)
      : [...currentAmenities, amenity];
    onFiltersChange({ ...filters, amenities: newAmenities });
  };

  const activeFilterCount = [
    filters.location,
    filters.guests,
    filters.propertyType?.length,
    filters.priceRange,
    filters.amenities?.length,
  ].filter(Boolean).length;

  return (
    <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-glass border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Location Search */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'rounded-full px-6 h-12 gap-2 transition-all duration-200',
                  filters.location && 'bg-foreground text-background'
                )}
              >
                <Search className="w-4 h-4" />
                <span className="font-medium">
                  {filters.location || 'Location'}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4" align="start">
              <div className="space-y-3">
                <h4 className="font-display font-semibold">Where to?</h4>
                <div className="flex gap-2">
                  <Input
                    placeholder="Search destinations"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleLocationSearch()}
                  />
                  <Button onClick={handleLocationSearch}>Go</Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Guests */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'rounded-full px-6 h-12 gap-2 transition-all duration-200',
                  filters.guests && 'bg-foreground text-background'
                )}
              >
                <Users className="w-4 h-4" />
                <span className="font-medium">
                  {filters.guests ? `${filters.guests} guests` : 'Guests'}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-4" align="start">
              <div className="space-y-4">
                <h4 className="font-display font-semibold">How many guests?</h4>
                <div className="flex items-center justify-between">
                  <span>Guests</span>
                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleGuestChange(Math.max(1, guestCount - 1))}
                      className="h-8 w-8 rounded-full p-0"
                    >
                      -
                    </Button>
                    <span className="w-8 text-center font-medium">{guestCount}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleGuestChange(guestCount + 1)}
                      className="h-8 w-8 rounded-full p-0"
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Property Type */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'rounded-full px-6 h-12 gap-2 transition-all duration-200',
                  filters.propertyType?.length && 'bg-foreground text-background'
                )}
              >
                <Home className="w-4 h-4" />
                <span className="font-medium">
                  {filters.propertyType?.length
                    ? `${filters.propertyType.length} types`
                    : 'Property Type'}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-4" align="start">
              <div className="space-y-3">
                <h4 className="font-display font-semibold">Property Type</h4>
                <div className="space-y-2">
                  {propertyTypes.map((type) => (
                    <label
                      key={type.value}
                      className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 p-2 rounded-md transition-colors"
                    >
                      <Checkbox
                        checked={filters.propertyType?.includes(type.value)}
                        onCheckedChange={() => handlePropertyTypeToggle(type.value)}
                      />
                      <span>{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Price Range */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'rounded-full px-6 h-12 gap-2 transition-all duration-200',
                  filters.priceRange && 'bg-foreground text-background'
                )}
              >
                <DollarSign className="w-4 h-4" />
                <span className="font-medium">
                  {filters.priceRange
                    ? `$${filters.priceRange.min} - $${filters.priceRange.max}`
                    : 'Price'}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4" align="start">
              <div className="space-y-4">
                <h4 className="font-display font-semibold">Price Range</h4>
                <div className="space-y-3">
                  <Slider
                    min={0}
                    max={1000}
                    step={10}
                    value={priceRange}
                    onValueChange={handlePriceChange}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-mono">${priceRange[0]}</span>
                    <span className="font-mono">${priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Amenities */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'rounded-full px-6 h-12 gap-2 transition-all duration-200',
                  filters.amenities?.length && 'bg-foreground text-background'
                )}
              >
                <Sparkles className="w-4 h-4" />
                <span className="font-medium">
                  {filters.amenities?.length
                    ? `${filters.amenities.length} amenities`
                    : 'Amenities'}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-4" align="start">
              <div className="space-y-3">
                <h4 className="font-display font-semibold">Amenities</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {amenitiesList.map((amenity) => (
                    <label
                      key={amenity}
                      className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 p-2 rounded-md transition-colors"
                    >
                      <Checkbox
                        checked={filters.amenities?.includes(amenity)}
                        onCheckedChange={() => handleAmenityToggle(amenity)}
                      />
                      <span>{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Clear Filters */}
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              onClick={() => onFiltersChange({})}
              className="rounded-full px-6 h-12 text-muted-foreground hover:text-foreground"
            >
              Clear all ({activeFilterCount})
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
