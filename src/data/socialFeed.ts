export type SocialPlatform = "youtube" | "instagram" | "facebook";

export interface SocialMediaPost {
  id: string;
  platform: SocialPlatform;
  format: "live" | "reel" | "post";
  title: string;
  offerTag: string;
  timingOrDate: string;
  url: string;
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
    offerTag: "LIVE DAILY 10:30 AM • SUITS FROM ₹499",
    timingOrDate: "YouTube Live (@lordshivcollection515)",
    url: "https://www.youtube.com/@lordshivcollection515/streams",
    thumbnail: "/images/stitch/image_14.png",
    linkedProductSlug: "embroidered-ladies-suit-set",
    thumbnailAccent: "#DC2626",
  },
  {
    id: "s2",
    platform: "instagram",
    format: "reel",
    title: "Embroidered Suit Sets — Counter Reel",
    offerTag: "₹850 WALA JUST ₹649",
    timingOrDate: "Instagram Reel (@lord_shiv_collection_)",
    url: "https://www.instagram.com/lord_shiv_collection_/",
    thumbnail: "/images/stitch/image_15.png",
    linkedProductSlug: "embroidered-ladies-suit-set",
    thumbnailAccent: "#E1306C",
  },
  {
    id: "s3",
    platform: "instagram",
    format: "reel",
    title: "Today's All-India Dispatched Parcels",
    offerTag: "DAILY PARCEL DISPATCH • DWARKA SEC-1",
    timingOrDate: "Instagram Reel (Dispatch Proof)",
    url: "https://www.instagram.com/lord_shiv_collection_/",
    thumbnail: "/images/stitch/image_16.png",
    linkedProductSlug: "pakistani-party-suit",
    thumbnailAccent: "#15803D",
  },
  {
    id: "s4",
    platform: "youtube",
    format: "reel",
    title: "Men's Coat Pant & Winter Jacket Wholesale Rates",
    offerTag: "COAT PANT ₹1,499 (MRP ₹4,599)",
    timingOrDate: "YouTube Short (@lordshivcollection515)",
    url: "https://www.youtube.com/@lordshivcollection515/shorts",
    thumbnail: "/images/stitch/image_17.png",
    linkedProductSlug: "mens-coat-pant-set",
    thumbnailAccent: "#D97706",
  },
  {
    id: "s5",
    platform: "facebook",
    format: "post",
    title: "Kids Princess Party Gowns & Winter Sets",
    offerTag: "KIDS WEAR FROM ₹485",
    timingOrDate: "Facebook Store Update",
    url: "https://www.facebook.com/share/1cokv819Zb/",
    thumbnail: "/images/stitch/image_18.png",
    linkedProductSlug: "girls-party-wear-gown",
    thumbnailAccent: "#1877F2",
  },
];
