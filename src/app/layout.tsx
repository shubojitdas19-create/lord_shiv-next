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
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.lordshivcollection.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Sabse Saste Ladies Suits, Men Coat Pant & Kids Wear Online COD | Lord Shiv Collection",
    template: "%s | Lord Shiv Collection",
  },
  description:
    "Buy Ladies Cotton Suits, Pakistani Party Wear, Men's Coat Pant, T-Shirts & Kids Gowns starting at ₹99. Direct Delhi wholesale & retail from Dwarka Sector 1 with Pan-India Delivery & Cash on Delivery (COD).",
  keywords: [
    "ladies suit wholesale Delhi",
    "saste ladies suit online COD",
    "cotton suit with dupatta under 700",
    "men coat pant under 1500 Delhi",
    "kids party wear gown online India",
    "winter pashmina suit with shawl",
    "Dwarka Sector 1 clothing store",
    "wholesale ethnic wear India",
    "Lord Shiv Collection",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  authors: [{ name: "Lord Shiv Collection" }],
  creator: "Lord Shiv Collection",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Lord Shiv Collection",
    title:
      "Sabse Saste Ladies Suits, Men Coat Pant & Kids Wear | Lord Shiv Collection",
    description:
      "Direct Delhi wholesale & retail fashion starting at ₹99. Ladies Suits, Kurtis, Coat Pant & Kids Wear • Pan-India Delivery & Cash on Delivery Available.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabse Saste Fashion Deals — Men, Women & Kids | Lord Shiv Collection",
    description:
      "Men, Women & Kids fashion starting at ₹99 • COD Available All India • Daily Live Sale 11:00 AM, 3 PM & 6 PM.",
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
