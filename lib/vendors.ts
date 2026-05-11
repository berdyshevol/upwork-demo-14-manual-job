export type VendorCategory = "photographers" | "venues" | "catering";

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  city: string;
  priceCents: number;
  depositCents: number;
  bio: string;
  hero: string;
  gallery: string[];
  rating: number;
  reviews: number;
}

export const VENDORS: Vendor[] = [
  {
    id: "lumen-stills",
    name: "Lumen Stills Photography",
    category: "photographers",
    city: "Boston",
    priceCents: 145000,
    depositCents: 25000,
    bio: "Editorial-style grad portraits. Two photographers, raw + edited gallery in 72 hours, campus access included.",
    hero: "linear-gradient(135deg,#0f172a,#1e3a8a)",
    gallery: ["#1e3a8a", "#1e293b", "#312e81"],
    rating: 4.9,
    reviews: 142,
  },
  {
    id: "northside-frames",
    name: "Northside Frames",
    category: "photographers",
    city: "Boston",
    priceCents: 95000,
    depositCents: 15000,
    bio: "Documentary-style senior shoots. Walk-the-quad and ceremony coverage with a same-day teaser reel.",
    hero: "linear-gradient(135deg,#0c4a6e,#0ea5e9)",
    gallery: ["#0c4a6e", "#075985", "#0369a1"],
    rating: 4.7,
    reviews: 88,
  },
  {
    id: "rosewood-portraits",
    name: "Rosewood Portraits",
    category: "photographers",
    city: "Chicago",
    priceCents: 180000,
    depositCents: 30000,
    bio: "Heirloom grad albums with a film-photographer aesthetic. Two outfit changes, 60 retouched images.",
    hero: "linear-gradient(135deg,#7f1d1d,#fb7185)",
    gallery: ["#7f1d1d", "#9f1239", "#be123c"],
    rating: 5.0,
    reviews: 64,
  },
  {
    id: "goldhour-co",
    name: "Goldhour Co.",
    category: "photographers",
    city: "Austin",
    priceCents: 120000,
    depositCents: 20000,
    bio: "Sunset cap-and-gown sessions on Mount Bonnell. Bring two friends free, drone B-roll optional.",
    hero: "linear-gradient(135deg,#92400e,#f59e0b)",
    gallery: ["#92400e", "#b45309", "#d97706"],
    rating: 4.8,
    reviews: 110,
  },
  {
    id: "harborlight-hall",
    name: "Harborlight Hall",
    category: "venues",
    city: "Boston",
    priceCents: 420000,
    depositCents: 50000,
    bio: "Waterfront ballroom with terrace, 200-guest capacity. Dance floor, AV and house bartenders included.",
    hero: "linear-gradient(135deg,#134e4a,#2dd4bf)",
    gallery: ["#134e4a", "#115e59", "#0f766e"],
    rating: 4.9,
    reviews: 51,
  },
  {
    id: "studio-21-loft",
    name: "Studio 21 Loft",
    category: "venues",
    city: "Chicago",
    priceCents: 285000,
    depositCents: 40000,
    bio: "Industrial loft with skyline view, 120 guests. BYO catering, in-house PA + cocktail bar setup.",
    hero: "linear-gradient(135deg,#1f2937,#94a3b8)",
    gallery: ["#1f2937", "#334155", "#475569"],
    rating: 4.6,
    reviews: 33,
  },
  {
    id: "the-quad-pavilion",
    name: "The Quad Pavilion",
    category: "venues",
    city: "Austin",
    priceCents: 195000,
    depositCents: 35000,
    bio: "Tented courtyard adjacent to UT campus. Picnic-style seating for 150, string lights, lawn games.",
    hero: "linear-gradient(135deg,#365314,#a3e635)",
    gallery: ["#365314", "#4d7c0f", "#65a30d"],
    rating: 4.5,
    reviews: 27,
  },
  {
    id: "saffron-table",
    name: "Saffron Table Catering",
    category: "catering",
    city: "Boston",
    priceCents: 8500,
    depositCents: 20000,
    bio: "Family-style Mediterranean menus, per-head pricing. Two passed apps + grain bowls + dessert station.",
    hero: "linear-gradient(135deg,#854d0e,#facc15)",
    gallery: ["#854d0e", "#a16207", "#ca8a04"],
    rating: 4.8,
    reviews: 96,
  },
  {
    id: "first-bite-collective",
    name: "First Bite Collective",
    category: "catering",
    city: "Chicago",
    priceCents: 7200,
    depositCents: 18000,
    bio: "Modern American grad buffet — sliders, mac stations, kid-friendly plates. Bartender add-on available.",
    hero: "linear-gradient(135deg,#7c2d12,#fb923c)",
    gallery: ["#7c2d12", "#9a3412", "#c2410c"],
    rating: 4.7,
    reviews: 71,
  },
  {
    id: "barbacoa-libre",
    name: "Barbacoa Libre",
    category: "catering",
    city: "Austin",
    priceCents: 6800,
    depositCents: 15000,
    bio: "Live-fire taco bar with brisket, al pastor, and a vegan jackfruit option. Includes setup + breakdown.",
    hero: "linear-gradient(135deg,#7f1d1d,#fb923c)",
    gallery: ["#7f1d1d", "#9a3412", "#b45309"],
    rating: 4.9,
    reviews: 118,
  },
];

export function getVendor(id: string): Vendor | undefined {
  return VENDORS.find((v) => v.id === id);
}

export const CATEGORIES: { key: VendorCategory; label: string }[] = [
  { key: "photographers", label: "Photographers" },
  { key: "venues", label: "Venues" },
  { key: "catering", label: "Catering" },
];

export function listCities(): string[] {
  return Array.from(new Set(VENDORS.map((v) => v.city))).sort();
}

export function filterVendors(category?: string, city?: string): Vendor[] {
  return VENDORS.filter((v) => {
    if (category && v.category !== category) return false;
    if (city && v.city !== city) return false;
    return true;
  });
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}
