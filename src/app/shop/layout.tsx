import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Collections — Suits, Kurtis, Coat Pant, Winter & Kids Wear",
  description:
    "Browse wholesale & retail fashion starting at ₹99. Ladies cotton suits, Pakistani party suits, men's coat pant, T-shirts, hoodies & kids party gowns with Cash on Delivery across India.",
  alternates: { canonical: "/shop" },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
