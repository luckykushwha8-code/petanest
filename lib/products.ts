export type Category = "Roses" | "Lilies" | "Tulips" | "Seasonal" | "Gifts";

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number; // INR
  compareAt?: number;
  rating: number;
  reviews: number;
  badge?: string;
  stems: string;
  /** Gradient stops + petal colours used by the built-in floral artwork. */
  palette: { from: string; to: string; petal: string; centre: string };
}

/**
 * Local catalogue seed. The shape mirrors the Firestore `products`
 * collection described in firestore.rules, so swapping this for a
 * Firestore query (see lib/firebase.ts) needs no UI changes.
 */
export const products: Product[] = [
  { id: "blush-rose-dozen", name: "Blush Rose Dozen", category: "Roses", description: "Twelve garden roses in soft blush, hand-tied with eucalyptus and silk ribbon.", price: 1299, compareAt: 1699, rating: 4.9, reviews: 412, badge: "Bestseller", stems: "12 stems", palette: { from: "#fde7ee", to: "#f7c3d4", petal: "#e55a7a", centre: "#f0c675" } },
  { id: "wine-and-velvet", name: "Wine & Velvet", category: "Roses", description: "Deep wine roses with dark foliage for evenings that deserve drama.", price: 1799, rating: 4.8, reviews: 268, badge: "Premium", stems: "18 stems", palette: { from: "#f3dbe4", to: "#d99ab2", petal: "#8e2447", centre: "#561c2d" } },
  { id: "ivory-lily-cloud", name: "Ivory Lily Cloud", category: "Lilies", description: "Fragrant ivory lilies floating over baby's breath and fern.", price: 1499, compareAt: 1899, rating: 4.9, reviews: 331, stems: "9 stems", palette: { from: "#fff6e8", to: "#f7e3c3", petal: "#fffaf0", centre: "#e8a13a" } },
  { id: "pink-stargazer", name: "Pink Stargazer", category: "Lilies", description: "Stargazer lilies in full blush with a sweet, room-filling perfume.", price: 1599, rating: 4.7, reviews: 194, stems: "8 stems", palette: { from: "#ffe9f3", to: "#f9c6dc", petal: "#ef7aa8", centre: "#a4133c" } },
  { id: "amsterdam-tulips", name: "Amsterdam Tulips", category: "Tulips", description: "A spring bunch of coral tulips, cut fresh and wrapped in kraft paper.", price: 999, compareAt: 1299, rating: 4.8, reviews: 287, badge: "Seasonal pick", stems: "15 stems", palette: { from: "#fff0e4", to: "#ffd3ae", petal: "#f2762e", centre: "#ffd166" } },
  { id: "butter-yellow-tulips", name: "Butter Tulip Bunch", category: "Tulips", description: "Sunny yellow tulips that make any desk feel like a morning in April.", price: 899, rating: 4.6, reviews: 158, stems: "12 stems", palette: { from: "#fffbe0", to: "#fbe8a6", petal: "#f2c230", centre: "#e07a2f" } },
  { id: "monsoon-marigold", name: "Monsoon Marigold", category: "Seasonal", description: "Marigolds and tuberose strung the traditional way, for pooja and festive doors.", price: 599, rating: 4.8, reviews: 503, badge: "Festive", stems: "Garland + bunch", palette: { from: "#fff3d6", to: "#ffd08a", petal: "#f59e0b", centre: "#b45309" } },
  { id: "winter-pine-wreath", name: "Winter Pine Wreath", category: "Seasonal", description: "Pine, dried orange and cinnamon on a hand-woven wreath base.", price: 1899, rating: 4.7, reviews: 96, stems: "40 cm wreath", palette: { from: "#e6f2e4", to: "#bcd8b8", petal: "#2f6b3a", centre: "#c2410c" } },
  { id: "orchid-in-clay", name: "Orchid in Clay", category: "Gifts", description: "A living phalaenopsis orchid in a handmade clay pot. Blooms for months.", price: 2199, compareAt: 2699, rating: 4.9, reviews: 221, badge: "Long-lasting", stems: "Potted plant", palette: { from: "#f3e8ff", to: "#ddc7f7", petal: "#9b5de5", centre: "#f15bb5" } },
  { id: "succulent-trio", name: "Succulent Trio", category: "Gifts", description: "Three easy-care succulents in ceramic pots — the gift that forgives busy people.", price: 799, rating: 4.6, reviews: 374, stems: "3 pots", palette: { from: "#e3f5ec", to: "#b7e4cd", petal: "#3d9970", centre: "#f0c675" } },
  { id: "rose-and-chocolate", name: "Roses & Chocolate Box", category: "Gifts", description: "Six red roses with assorted chocolates in our signature wine-coloured box.", price: 1499, rating: 4.8, reviews: 446, badge: "Gift-ready", stems: "6 roses + 12 pcs", palette: { from: "#ffe4e6", to: "#fda4af", petal: "#be123c", centre: "#f0c675" } },
  { id: "peony-dream", name: "Peony Dream", category: "Seasonal", description: "Ruffled peonies in cream and coral. Short season, unforgettable bouquet.", price: 2499, rating: 5.0, reviews: 88, badge: "Limited", stems: "7 stems", palette: { from: "#fff1f2", to: "#fecdd3", petal: "#fb7185", centre: "#fff7ed" } },
];

export const categories: Array<"All" | Category> = [
  "All",
  "Roses",
  "Lilies",
  "Tulips",
  "Seasonal",
  "Gifts",
];

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
