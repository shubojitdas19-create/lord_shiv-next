export type SocialPlatform = "youtube" | "instagram" | "facebook";

export interface SocialMediaPost {
  id: string;
  platform: SocialPlatform;
  format: "reel" | "live" | "post";
  title: string;
  offerTag: string;
  timingOrDate: string;
  url: string;
  embedId?: string;
  linkedProductSlug?: string;
  thumbnailAccent: string;
}

export const SOCIAL_FEED: SocialMediaPost[] = [
  {
    id: "s1",
    platform: "youtube",
    format: "live",
    title: "Today's Trending Live Sale — Ladies Suit Sets & Winter Wear",
    offerTag: "SUITS FROM ₹499",
    timingOrDate: "LIVE DAILY • 10:30 AM & 3:00 PM",
    url: "https://www.youtube.com/@lordshivcollection515/streams",
    linkedProductSlug: "embroidered-ladies-suit-set",
    thumbnailAccent: "#DC2626",
  },
  {
    id: "s2",
    platform: "instagram",
    format: "reel",
    title: "₹850 Wala Embroidered Suit Set — Limited Stock Deal",
    offerTag: "₹850 WALA JUST ₹649",
    timingOrDate: "Instagram Reel",
    url: "https://www.instagram.com/lord_shiv_collection_/",
    linkedProductSlug: "embroidered-ladies-suit-set",
    thumbnailAccent: "#E1306C",
  },
  {
    id: "s3",
    platform: "instagram",
    format: "reel",
    title: "Daily Parcel Dispatch Proof — Dwarka Sector 1 Store",
    offerTag: "100% TRUSTED DISPATCH",
    timingOrDate: "Instagram Reel",
    url: "https://www.instagram.com/lord_shiv_collection_/",
    linkedProductSlug: "pakistani-party-suit",
    thumbnailAccent: "#15803D",
  },
  {
    id: "s4",
    platform: "youtube",
    format: "reel",
    title: "Men's Coat Pant & Winter Jacket Wholesale Rates",
    offerTag: "COAT PANT ₹1,499",
    timingOrDate: "YouTube Short",
    url: "https://www.youtube.com/@lordshivcollection515/shorts",
    linkedProductSlug: "mens-coat-pant-set",
    thumbnailAccent: "#B45309",
  },
  {
    id: "s5",
    platform: "facebook",
    format: "post",
    title: "Kids Winter & Princess Party Gowns — Fresh Stock Arrived",
    offerTag: "KIDS WEAR FROM ₹485",
    timingOrDate: "Facebook Update",
    url: "https://www.facebook.com/share/1cokv819Zb/",
    linkedProductSlug: "girls-party-wear-gown",
    thumbnailAccent: "#1877F2",
  },
];
