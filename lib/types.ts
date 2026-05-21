export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  colors: string[];
  sizes: number[];
  rating: number;
  reviewCount: number;
  description: string;
  features: string[];
  badge?: string;
  inStock: boolean;
  reviews: Review[];
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: number;
  selectedColor: string;
}

export interface FilterState {
  sizes: number[];
  colors: string[];
  minPrice: number;
  maxPrice: number;
  sortBy: string;
}
