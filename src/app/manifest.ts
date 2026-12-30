import type { MetadataRoute } from "next";
import { STORE_INFO } from "@/data/store";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${STORE_INFO.name} — Wholesale & Retail Fashion`,
    short_name: "Lord Shiv",
    description: STORE_INFO.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#D97706",
    icons: [
      {
        src: "/icon.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
      {
        src: "/apple-icon.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
