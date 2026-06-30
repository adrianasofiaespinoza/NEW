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

export interface Order {
  id: string;
  date: string;
  items: number;
  total: string;
  status: string;
  statusCol: string;
}
