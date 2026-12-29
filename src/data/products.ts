export interface ProductVariant {
  id: string;
  title: string;
  sku?: string | null;
  priceOverride?: number | null;
  stockQuantity: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "women" | "men" | "kids" | "winter" | "party";
  price: number;
  mrp: number;
  sizes: string[];
  variants?: ProductVariant[];
  badge?: string;
  fabric: string;
  description: string;
  inStock: boolean;
  freeDelivery: boolean;
  codAvailable: boolean;
  colorTag: string;
  image: string;
  gallery: string[];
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
    badge: "-24% OFF",
    fabric: "Soft Cotton Blend",
    description:
      "Trending daily & festive ladies 3-piece suit set featuring fine thread embroidery and matching dupatta. Comfortable all-day wear straight from our Dwarka Sector 1 collection.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Mustard & Maroon",
    image: "/images/stitch/image_8.webp",
    gallery: ["/images/stitch/image_8.webp", "/images/stitch/image_2.webp", "/images/stitch/image_15.webp"],
  },
  {
    id: "p2",
    slug: "pakistani-party-suit",
    name: "Pakistani Designer Party Wear Suit",
    category: "party",
    price: 849,
    mrp: 1199,
    sizes: ["M", "L", "XL", "XXL"],
    badge: "-29% OFF",
    fabric: "Georgette with Soft Inner",
    description:
      "Elegant Pakistani-style embroidered suit with heavy lace work and flowy dupatta. Perfect for weddings, festivals, and family functions.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Emerald Teal",
    image: "/images/stitch/image_9.webp",
    gallery: ["/images/stitch/image_9.webp", "/images/stitch/image_6.webp", "/images/stitch/image_14.webp"],
  },
  {
    id: "p3",
    slug: "mens-coat-pant-set",
    name: "Men's Formal & Party Coat Pant 2-Piece",
    category: "men",
    price: 1499,
    mrp: 4599,
    sizes: ["38", "40", "42", "44"],
    badge: "-67% OFF",
    fabric: "Structured Terry Rayon",
    description:
      "Sharp tailored men's blazer and trouser set at unbeatable wholesale pricing. Ideal for weddings, receptions, and formal events.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Classic Charcoal",
    image: "/images/stitch/image_10.webp",
    gallery: ["/images/stitch/image_10.webp", "/images/stitch/image_17.webp", "/images/stitch/image_3.webp"],
  },
  {
    id: "p4",
    slug: "girls-party-wear-gown",
    name: "Girls Princess Party Wear Gown",
    category: "kids",
    price: 799,
    mrp: 1199,
    sizes: ["22", "24", "26", "28", "30", "32"],
    badge: "-33% OFF",
    fabric: "Net & Soft Satin Lining",
    description:
      "Flared party wear princess frock/gown with soft cotton-satin inner lining so kids stay comfortable all evening.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Peach Pink",
    image: "/images/stitch/image_11.webp",
    gallery: ["/images/stitch/image_11.webp", "/images/stitch/image_18.webp", "/images/stitch/image_4.webp"],
  },
  {
    id: "p5",
    slug: "kashmiri-winter-suit",
    name: "Kashmiri Warm Winter Woollen Suit",
    category: "winter",
    price: 1099,
    mrp: 1499,
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "-27% OFF",
    fabric: "Pure Pashmina Blend",
    description:
      "Cozy warm Kashmiri embroidered winter suit with matching garam shawl. Keeps you warm while looking festive.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Royal Wine",
    image: "/images/stitch/image_12.webp",
    gallery: ["/images/stitch/image_12.webp", "/images/stitch/image_5.webp", "/images/stitch/image_14.webp"],
  },
  {
    id: "p6",
    slug: "mens-cotton-tshirt",
    name: "Men's Everyday Cotton Round-Neck T-Shirt",
    category: "men",
    price: 99,
    mrp: 249,
    sizes: ["M", "L", "XL", "XXL"],
    badge: "LOOT ₹99",
    fabric: "100% Breathable Cotton",
    description:
      "Super affordable daily wear cotton T-shirt from our Sabse Sasta Deal collection. Grab multiple colors at wholesale price.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Assorted Colors",
    image: "/images/stitch/image_13.webp",
    gallery: ["/images/stitch/image_13.webp", "/images/stitch/image_3.webp"],
  },
  {
    id: "p7",
    slug: "mens-jeans-combo",
    name: "Men's Stretchable Denim & Casual Combo",
    category: "men",
    price: 699,
    mrp: 999,
    sizes: ["28", "30", "32", "34", "36"],
    badge: "COMBO DEAL",
    fabric: "Stretch Cotton Denim",
    description:
      "Comfortable everyday stretch denim jeans & casual shirt combo with modern slim-tapered fit and durable stitching.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Dark Indigo",
    image: "/images/stitch/image_3.webp",
    gallery: ["/images/stitch/image_3.webp", "/images/stitch/image_17.webp"],
  },
  {
    id: "p8",
    slug: "stylish-winter-hoodie",
    name: "Unisex Stylish Fleece Winter Hoodie & Jacket",
    category: "winter",
    price: 549,
    mrp: 799,
    sizes: ["S", "M", "L", "XL"],
    badge: "WINTER DEAL",
    fabric: "Heavy 320 GSM Fleece",
    description:
      "Warm, soft-brushed fleece winter wear with cozy lining and snug ribbed cuffs for chilly mornings.",
    inStock: true,
    freeDelivery: true,
    codAvailable: true,
    colorTag: "Charcoal & Olive",
    image: "/images/stitch/image_5.webp",
    gallery: ["/images/stitch/image_5.webp", "/images/stitch/image_12.webp"],
  },
];
