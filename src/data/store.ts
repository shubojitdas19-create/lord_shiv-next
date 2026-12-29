export const STORE_INFO = {
  name: "Lord Shiv Collection",
  tagline: "Sabse Saste Fashion Deals — Men, Women & Kids",
  subTagline: "Wholesale & Retail • Pan-India Delivery • Cash on Delivery Available",
  address: "D-60, Mahavir Vihar, Sector 1 Dwarka, Dwarka, New Delhi, Delhi, 110045",
  shortAddress: "Dwarka Sec-1, New Delhi",
  hours: "09:00 AM – 10:00 PM (Open All Days)",
  email: "LordShivcollection@gmail.com",
  phones: {
    primaryWhatsapp: "919311921785",
    displayPrimary: "9311921785",
    secondaryWhatsapp: "919205935924",
    displaySecondary: "9205935924",
    callNumber: "9311921785",
  },
  codCharge: 100,
  social: {
    youtube: "https://www.youtube.com/@lordshivcollection515",
    instagram: "https://www.instagram.com/lord_shiv_collection_/",
    facebook: "https://www.facebook.com/share/1cokv819Zb/",
  },
  liveTimings: ["11:00 AM", "3:00 PM", "6:00 PM"],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=D-60+Mahavir+Vihar+Sector+1+Dwarka+New+Delhi+110045",
} as const;

export function getWhatsAppUrl(
  message: string,
  phone: string = STORE_INFO.phones.primaryWhatsapp
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  startingPrice: number;
  badge?: string;
  description: string;
  accentColor: string;
  image: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: "women",
    name: "Women",
    slug: "women",
    startingPrice: 349,
    description: "Suits, Kurtis & Sarees",
    accentColor: "#FFF1F2",
    image: "/images/stitch/image_2.webp",
  },
  {
    id: "men",
    name: "Men",
    slug: "men",
    startingPrice: 99,
    description: "T-Shirts, Shirts & Coats",
    accentColor: "#EFF6FF",
    image: "/images/stitch/image_3.webp",
  },
  {
    id: "kids",
    name: "Kids",
    slug: "kids",
    startingPrice: 485,
    description: "Party Gowns & Winter Sets",
    accentColor: "#FEF3C7",
    image: "/images/stitch/image_4.webp",
  },
  {
    id: "winter",
    name: "Winter Wear",
    slug: "winter",
    startingPrice: 549,
    description: "Jackets, Hoodies & Shawls",
    accentColor: "#F1F5F9",
    image: "/images/stitch/image_5.webp",
  },
  {
    id: "party",
    name: "Party Wear",
    slug: "party",
    startingPrice: 849,
    description: "Festive & Wedding Suits",
    accentColor: "#FDF4FF",
    image: "/images/stitch/image_6.webp",
  },
  {
    id: "under-999",
    name: "Under ₹999",
    slug: "under-999",
    startingPrice: 99,
    badge: "HOT DEALS",
    description: "Best Budget Picks",
    accentColor: "#FEF2F2",
    image: "/images/stitch/image_7.webp",
  },
];
