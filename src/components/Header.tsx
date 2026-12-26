"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X, Phone, ChevronRight } from "lucide-react";
import { STORE_INFO, getWhatsAppUrl } from "@/data/store";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  const { totalCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMenuOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
        {/* Top Announcement Ticker */}
        <div className="bg-slate-900 text-amber-300 text-[11px] sm:text-xs font-medium py-1.5 overflow-hidden">
          <div className="hidden md:flex items-center justify-center gap-6 px-4">
            <span>FREE SHIPPING ALL INDIA</span>
            <span className="text-slate-600">•</span>
            <span>CASH ON DELIVERY (COD) AVAILABLE</span>
            <span className="text-slate-600">•</span>
            <span>DAILY LIVE SALE: 10:30 AM, 3:00 PM &amp; 6:00 PM</span>
            <span className="text-slate-600">•</span>
            <span>DWARKA SEC-1, DELHI</span>
          </div>
          <div className="md:hidden whitespace-nowrap flex animate-ticker w-max">
            <span className="px-4">
              FREE SHIPPING ALL INDIA • COD AVAILABLE • LIVE: 10:30 AM, 3:00 PM &amp; 6:00 PM • DWARKA SEC-1, DELHI
            </span>
            <span className="px-4" aria-hidden="true">
              FREE SHIPPING ALL INDIA • COD AVAILABLE • LIVE: 10:30 AM, 3:00 PM &amp; 6:00 PM • DWARKA SEC-1, DELHI
            </span>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 md:h-[68px] flex items-center justify-between gap-3">
          {/* Left: Hamburger (Mobile) + Brand Logo */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden w-11 h-11 -ml-1.5 flex items-center justify-center rounded-xl text-slate-800 hover:bg-slate-100 active:scale-95 transition shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link href="/" className="flex items-center gap-2.5 group min-w-0">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border border-amber-500/40 bg-slate-900 shrink-0 shadow-sm">
                <img
                  src="/images/logo.jpg"
                  alt={STORE_INFO.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="leading-tight min-w-0">
                <span className="font-heading font-bold text-base md:text-lg text-slate-900 tracking-tight block truncate">
                  Lord Shiv Collection
                </span>
                <span className="hidden sm:block text-[11px] text-amber-700 font-semibold">
                  Wholesale &amp; Retail • Delhi
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700">
            <Link href="/" className="hover:text-amber-700 transition-colors">
              Home
            </Link>
            <Link href="/shop?category=women" className="hover:text-amber-700 transition-colors">
              Women
            </Link>
            <Link href="/shop?category=men" className="hover:text-amber-700 transition-colors">
              Men
            </Link>
            <Link href="/shop?category=kids" className="hover:text-amber-700 transition-colors">
              Kids
            </Link>
            <Link
              href="/#live-sale"
              className="flex items-center gap-1.5 text-red-600 hover:text-red-700 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              Live Sale
            </Link>
            <Link href="/contact" className="hover:text-amber-700 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right: Search, WhatsApp, Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="w-11 h-11 flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 active:scale-95 transition"
            >
              <Search className="w-5 h-5" />
            </button>

            <a
              href={getWhatsAppUrl("Hi Lord Shiv Collection! I want to order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-[#25D366] text-white text-xs font-bold shadow-sm hover:bg-[#20bd5a] active:scale-95 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Order</span>
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping bag"
              className="relative w-11 h-11 flex items-center justify-center rounded-xl text-slate-900 hover:bg-slate-100 active:scale-95 transition"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <motion.span
                  key={totalCount}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums"
                >
                  {totalCount}
                </motion.span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-slate-200 bg-white overflow-hidden"
            >
              <form
                onSubmit={handleSearch}
                className="max-w-3xl mx-auto px-4 py-2.5 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search suits, kurtis, coat pant, hoodies, kids gown..."
                  autoFocus
                  className="flex-1 h-11 px-4 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
                >
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Slide-Out Menu Drawer (Rendered OUTSIDE <header> so backdrop-blur doesn't clip fixed height!) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile menu"
              className="fixed top-0 left-0 bottom-0 z-50 w-[85%] max-w-[320px] h-dvh bg-white shadow-2xl flex flex-col md:hidden"
            >
              {/* Drawer Brand Header */}
              <div className="bg-slate-900 text-white p-4 space-y-3 shrink-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src="/images/logo.jpg"
                      alt={STORE_INFO.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-500 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="font-heading font-bold text-base text-white block truncate">
                        Lord Shiv Collection
                      </span>
                      <span className="text-[11px] text-slate-300 block truncate">
                        Dwarka Sec-1 • Wholesale &amp; Retail
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-white hover:bg-slate-700 shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    Open 9 AM – 10 PM
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                    Free COD
                  </span>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="p-3 flex-1 overflow-y-auto space-y-1 text-sm font-semibold text-slate-800">
                {[
                  { label: "Home", href: "/" },
                  { label: "Shop All Products", href: "/shop" },
                  { label: "Women's Suits & Kurtis", href: "/shop?category=women" },
                  { label: "Men's Wear & Coats", href: "/shop?category=men" },
                  { label: "Kids' Party & Winter", href: "/shop?category=kids" },
                  { label: "Under ₹999 Hot Deals", href: "/shop?maxPrice=999" },
                  { label: "Daily Live Sale", href: "/#live-sale" },
                  { label: "Visit Dwarka Store & Contact", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-3 rounded-xl hover:bg-slate-100 active:bg-slate-200 transition"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                ))}
              </nav>

              {/* Drawer Footer CTAs */}
              <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2 shrink-0">
                <a
                  href={`tel:+91${STORE_INFO.phones.displayPrimary}`}
                  className="flex items-center justify-center gap-2 w-full h-11 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-bold"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {STORE_INFO.phones.displayPrimary}</span>
                </a>
                <a
                  href={getWhatsAppUrl("Hi Lord Shiv Collection! I want to order.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full h-11 rounded-xl bg-[#25D366] text-white text-sm font-bold"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
