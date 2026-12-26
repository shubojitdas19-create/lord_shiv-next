import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { CartDrawer } from "@/components/CartDrawer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lordshivcollection.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lord Shiv Collection | Sabse Saste Fashion Deals — Men, Women & Kids",
    template: "%s | Lord Shiv Collection",
  },
  description:
    "Shop trendy Ladies Suits, Kurtis, Men's Coat Pant, T-Shirts & Kids Party Wear starting at ₹99 from Dwarka Sector 1, New Delhi. Free Shipping All India & Cash on Delivery (COD) Available.",
  keywords: [
    "Lord Shiv Collection",
    "Dwarka Sector 1 clothing store",
    "Ladies suits wholesale Delhi",
    "Sabse Saste Fashion Deals",
    "Men coat pant Delhi",
    "Kids party wear gown",
    "COD ethnic wear India",
  ],
  authors: [{ name: "Lord Shiv Collection" }],
  creator: "Lord Shiv Collection",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Lord Shiv Collection",
    title: "Lord Shiv Collection | Sabse Saste Fashion Deals — Men, Women & Kids",
    description:
      "Direct Delhi wholesale & retail fashion starting at ₹99. Ladies Suits, Kurtis, Coat Pant & Kids Wear • Free Shipping & Cash on Delivery.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lord Shiv Collection | Sabse Saste Fashion Deals",
    description:
      "Men, Women & Kids fashion starting at ₹99 • Free Shipping & COD All India • Daily Live Sale 10:30 AM, 3 PM & 6 PM.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-slate-900">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
