export type CategorySlug =
  | "sarees"
  | "dresses"
  | "kurtis"
  | "ethnic"
  | "western"
  | "accessories";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: number;
  name: string;
  cat: CategorySlug;
  sub: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  fabric: string;
  occasion: string;
  colors: ProductColor[];
  sizes: string[];
  img: string;
  isNew?: boolean;
  isBest?: boolean;
  desc: string;
}

export interface CategoryTile {
  name: string;
  img: string;
  href: string;
}

export interface CollectionInfo {
  slug: Exclude<CategorySlug, "accessories">;
  title: string;
  eyebrow: string;
  blurb: string;
  subs: string[];
  img: string;
}

export interface CartItem {
  id: number;
  size: string;
  color: string;
  qty: number;
}

export interface OrderRecord {
  no: string;
  name: string;
  email: string;
  phone: string;
  addr: string;
  pay: string;
  deliveryMethod: "standard" | "express";
  items: CartItem[];
  subtotal: number;
  disc: number;
  ship: number;
  total: number;
  eta: string;
}

export type SortOption = "featured" | "newest" | "low" | "high" | "best";
export type PriceRangeKey = "u2" | "25" | "510" | "a10";
