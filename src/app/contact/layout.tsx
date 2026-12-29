import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Visit Dwarka Sector 1 Store",
  description:
    "Visit Lord Shiv Collection at D-60, Mahavir Vihar, Sector 1 Dwarka, New Delhi 110045. Open all days 9 AM – 10 PM. Call or WhatsApp 9311921785 for wholesale & retail orders.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
