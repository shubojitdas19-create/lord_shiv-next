export type SocialPlatform = "youtube" | "instagram" | "facebook";

export interface SocialMediaPost {
  id: string;
  platform: SocialPlatform;
  format: "live" | "reel" | "post";
  title: string;
  offerTag: string;
  timingOrDate: string;
  url: string;
  embedUrl: string;
  thumbnail: string;
  linkedProductSlug?: string;
  thumbnailAccent: string;
}

export const SOCIAL_FEED: SocialMediaPost[] = [
  {
    id: "s1",
    platform: "youtube",
    format: "live",
    title: "Today's Live Store Haul — Ladies Suits & Kurtis",
    offerTag: "LIVE DAILY 11:00 AM • SUITS FROM ₹499",
    timingOrDate: "YouTube Live (@lordshivcollection515)",
    url: "https://www.youtube.com/watch?v=MWUcziUOZdY",
    embedUrl: "https://www.youtube.com/embed/MWUcziUOZdY?autoplay=1&rel=0",
    thumbnail: "/images/stitch/image_14.webp",
    linkedProductSlug: "embroidered-ladies-suit-set",
    thumbnailAccent: "#DC2626",
  },
  {
    id: "s2",
    platform: "instagram",
    format: "reel",
    title: "Party Wear & Embroidered Suit Sets — Counter Reel",
    offerTag: "₹850 WALA JUST ₹649",
    timingOrDate: "Instagram Reel (@lord_shiv_collection_)",
    url: "https://www.instagram.com/lord_shiv_collection_/reel/DhaEXsOBFJ-/",
    embedUrl: "https://www.instagram.com/reel/DhaEXsOBFJ-/embed",
    thumbnail: "/images/stitch/image_15.webp",
    linkedProductSlug: "embroidered-ladies-suit-set",
    thumbnailAccent: "#E1306C",
  },
  {
    id: "s3",
    platform: "instagram",
    format: "reel",
    title: "Premium Party Wear & Daily Parcel Dispatch",
    offerTag: "DAILY PARCEL DISPATCH • DWARKA SEC-1",
    timingOrDate: "Instagram Reel (@lord_shiv_collection_)",
    url: "https://www.instagram.com/lord_shiv_collection_/reel/DhZzVtgpuMu/",
    embedUrl: "https://www.instagram.com/reel/DhZzVtgpuMu/embed",
    thumbnail: "/images/stitch/image_16.webp",
    linkedProductSlug: "pakistani-party-suit",
    thumbnailAccent: "#15803D",
  },
  {
    id: "s4",
    platform: "youtube",
    format: "reel",
    title: "Designer Suit & Wholesale Stock Showcase",
    offerTag: "COAT PANT ₹1,499 • SUITS ₹499",
    timingOrDate: "YouTube Short (@lordshivcollection515)",
    url: "https://www.youtube.com/shorts/WbtdceBkUHY",
    embedUrl: "https://www.youtube.com/embed/WbtdceBkUHY?autoplay=1&rel=0",
    thumbnail: "/images/stitch/image_17.webp",
    linkedProductSlug: "mens-coat-pant-set",
    thumbnailAccent: "#D97706",
  },
  {
    id: "s5",
    platform: "facebook",
    format: "post",
    title: "Latest 2026 Collection & Kids Party Gowns",
    offerTag: "KIDS WEAR FROM ₹485",
    timingOrDate: "Facebook & Live Showcase",
    url: "https://www.facebook.com/share/1cokv819Zb/",
    embedUrl: "https://www.youtube.com/embed/Oi1TuXb7OgI?autoplay=1&rel=0",
    thumbnail: "/images/stitch/image_18.webp",
    linkedProductSlug: "girls-party-wear-gown",
    thumbnailAccent: "#1877F2",
  },
];
