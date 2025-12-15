export interface Property {
  id: string;
  title: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  propertyType: PropertyType;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
  };
  availability: {
    [date: string]: boolean;
  };
}

export type PropertyType = 'entire-home' | 'private-room' | 'shared-room' | 'unique-stay';

export interface PropertyFilters {
  location?: string;
  dateRange?: {
    from: Date;
    to: Date;
  };
  guests?: number;
  propertyType?: PropertyType[];
  priceRange?: {
    min: number;
    max: number;
  };
  amenities?: string[];
}

export type ViewMode = 'map' | 'grid';
