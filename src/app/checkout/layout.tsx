import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "1-Page Fast Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
