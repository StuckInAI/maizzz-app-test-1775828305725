export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  priceRange: string;
  image: string;
  distance: string;
  category: string;
  featured?: boolean;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  quantity?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Deal {
  id: number;
  title: string;
  description: string;
  discount: string;
  code: string;
  bgColor: string;
}

export interface TimeSlot {
  id: number;
  time: string;
  available: boolean;
}
