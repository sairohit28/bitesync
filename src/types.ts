export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  isVeg: boolean;
  isBestSeller?: boolean;
  rating?: number;
  image: string;
  category: string;
  addons?: {
    title: string;
    choices: { name: string; price: number }[];
  }[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  reviewsCount: number;
  cuisines: string[];
  image: string;
  distance: number; // in km
  timeToDeliver: number; // in mins
  costForTwo: number; // in USD or currency symbol of choice
  address: string;
  tags: string[];
  isOffers: boolean;
  promoText?: string;
  menu: MenuItem[];
  reviews: Review[];
  featured?: boolean;
}

export interface CartItem {
  id: string; // unique ID representing item + specific addons selection
  menuItem: MenuItem;
  quantity: number;
  selectedAddons?: { [title: string]: { name: string; price: number } };
  notes?: string;
}

export type OrderStatus = 'placed' | 'confirmed' | 'cooking' | 'out_for_delivery' | 'delivered';

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantAddress: string;
  items: CartItem[];
  status: OrderStatus;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  total: number;
  address: string;
  instructions?: string;
  orderTime: string;
  eta: number; // minutes remaining / starting
  paymentMethod: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  // Metadata for AI recommended actions
  recommendations?: {
    restaurantId: string;
    itemId: string;
    itemName: string;
    price: number;
  }[];
}
