export interface Product {
  id: number;
  name: string;
  cat: string;
  gender: string;
  price: number;
  badge?: string;
  colors: string[];
  image?: string;
  description?: string;
  materials?: string;
  /** Units in stock per size (loaded from the database). */
  sizes?: SizeStock[];
}

export interface SizeStock {
  size: string;
  stock: number;
}

export interface SessionUser {
  id: number;
  name: string;
  email: string;
}

export interface CartItem {
  id: number;
  size: string;
  qty: number;
}

export interface Collection {
  id: string;
  name: string;
  season: string;
  desc: string;
  tint: string;
  dark: boolean;
  image?: string;
}

export interface Review {
  name: string;
  stars: string;
  text: string;
}

export interface OrderSummary {
  id: number;
  createdAt: string;
  status: string;
  totalCents: number;
  itemCount: number;
  items: { productId: number; productName: string; size: string; quantity: number; unitPriceCents: number }[];
}
