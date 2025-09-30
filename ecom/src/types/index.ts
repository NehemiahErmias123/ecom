// src/types/index.ts
// Product interface
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// CartItem interface (flattened for components)
export interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

// CartItemContext interface (used in context)
export interface CartItemContext {
  product: Product;
  quantity: number;
}

// User interface
export interface User {
  id: number;
  name: string;
  email: string;
  token?: string; // optional token for authentication
}

// Order interface
export interface Order {
  id: number;
  userId: number;
  items: CartItem[];
  total: number;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  isPaid: boolean;
  paidAt?: string;
  createdAt: string;
}

// Form validation types (example)
export interface LoginForm {
  email: string;
  password: string;
}

export interface CheckoutForm {
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: string;
}

// FilterOptions interface for product filtering
export interface FilterOptions {
  category: string;
  search: string;
  priceMin: number;
  priceMax: number;
  sortBy: "price-asc" | "price-desc" | "name-asc" | "name-desc" | "rating-desc";
}

// WishlistItem interface
export interface WishlistItem {
  product: Product;
}

// AuthResponse interface for login
export interface AuthResponse {
  user: User;
  token: string;
}
