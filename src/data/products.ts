export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "women" | "men" | "kids" | "winter" | "party";
  price: number;
  mrp: number;
  sizes: string[];
  badge?: string;
  fabric: string;
  description: string;
  inStock: boolean;
  freeDelivery: boolean;
  codAvailable: boolean;
  colorTag: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "embroidered-ladies-suit-set",
    name: "Embroidered Ladies Suit Set with Dupatta",
    category: "women",
    price: 649,
    mrp: 850,
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "Best Seller",
    fabric: "Soft Cotton Blend",
    description:
      "Trending daily & festive ladies 3-piece suit set featuring fine thread embroidery and matching dupatta. Comfortable all-day wear.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Mustard & Maroon",
  },
  {
    id: "p2",
    slug: "pakistani-party-suit",
    name: "Pakistani Designer Party Wear Suit",
    category: "party",
    price: 849,
    mrp: 1199,
    sizes: ["M", "L", "XL", "XXL"],
    badge: "Trending",
    fabric: "Georgette with Inner",
    description:
      "Elegant Pakistani-style embroidered suit with heavy lace work and flowy dupatta. Perfect for weddings and family functions.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Emerald Teal",
  },
  {
    id: "p3",
    slug: "kashmiri-winter-suit",
    name: "Kashmiri Warm Winter Woollen Suit",
    category: "winter",
    price: 1099,
    mrp: 1499,
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "Winter Special",
    fabric: "Pure Pashmina Blend",
    description:
      "Cozy warm Kashmiri embroidered winter suit with matching garam shawl. Keeps you warm while looking festive.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Royal Wine",
  },
  {
    id: "p4",
    slug: "mens-coat-pant-set",
    name: "Men's Formal & Party Coat Pant 2-Piece",
    category: "men",
    price: 1499,
    mrp: 4599,
    sizes: ["38", "40", "42", "44"],
    badge: "67% OFF",
    fabric: "Structured Terry Rayon",
    description:
      "Sharp tailored men's blazer and trouser set at unbeatable wholesale pricing. Ideal for weddings, receptions, and events.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Classic Charcoal",
  },
  {
    id: "p5",
    slug: "mens-jeans-combo",
    name: "Men's Stretchable Denim Jeans Combo",
    category: "men",
    price: 699,
    mrp: 999,
    sizes: ["28", "30", "32", "34", "36"],
    badge: "Combo Deal",
    fabric: "Stretch Cotton Denim",
    description:
      "Comfortable everyday stretch denim jeans with modern slim-tapered fit and durable stitching.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Dark Indigo",
  },
  {
    id: "p6",
    slug: "stylish-winter-hoodie",
    name: "Unisex Stylish Fleece Winter Hoodie",
    category: "winter",
    price: 549,
    mrp: 799,
    sizes: ["S", "M", "L", "XL"],
    badge: "Free Shipping",
    fabric: "Heavy 320 GSM Fleece",
    description:
      "Warm, soft-brushed fleece hoodie with kangaroo pocket and snug ribbed cuffs for chilly mornings.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Jet Black",
  },
  {
    id: "p7",
    slug: "girls-party-wear-gown",
    name: "Girls Princess Party Wear Gown",
    category: "kids",
    price: 799,
    mrp: 1199,
    sizes: ["22", "24", "26", "28", "30", "32"],
    badge: "Kids Favorite",
    fabric: "Net & Soft Satin Lining",
    description:
      "Flared party wear princess frock/gown with soft cotton-satin inner lining so kids stay comfortable all evening.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Peach Pink",
  },
  {
    id: "p8",
    slug: "mens-cotton-tshirt",
    name: "Men's Everyday Cotton Round-Neck T-Shirt",
    category: "men",
    price: 99,
    mrp: 249,
    sizes: ["M", "L", "XL", "XXL"],
    badge: "Loot Deal ₹99",
    fabric: "100% Breathable Cotton",
    description:
      "Super affordable daily wear cotton T-shirt from our Sabse Sasta Deal collection. Grab multiple colors.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Assorted Colors",
  },
];
