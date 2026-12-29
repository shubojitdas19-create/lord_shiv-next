"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { getStoreProducts } from "@/lib/api/client";
import { getWhatsAppUrl } from "@/data/store";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const FILTER_PILLS = [
  { id: "all", label: "All" },
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "kids", label: "Kids" },
  { id: "winter", label: "Winter" },
  { id: "party", label: "Party Wear" },
  { id: "under-499", label: "Under ₹499" },
  { id: "under-999", label: "Under ₹999" },
] as const;

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const initialMaxPrice = searchParams.get("maxPrice");
  const initialQ = searchParams.get("q") || "";

  const defaultTab =
    initialMaxPrice === "499"
      ? "under-499"
      : initialMaxPrice === "999"
      ? "under-999"
      : initialCategory || "all";

  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [activePill, setActivePill] = useState<string>(defaultTab);
  const [searchQuery, setSearchQuery] = useState<string>(initialQ);
  const [sortBy, setSortBy] = useState<"popular" | "combo" | "sale" | "low" | "high">("popular");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  useEffect(() => {
    let active = true;
    getStoreProducts({ limit: 100 }).then((liveProducts) => {
      if (active && liveProducts.length > 0) {
        setProducts(liveProducts);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activePill === "under-499") {
      list = list.filter((p) => p.price <= 499);
    } else if (activePill === "under-999") {
      list = list.filter((p) => p.price <= 999);
    } else if (activePill !== "all") {
      list = list.filter((p) => p.category === activePill);
    }

    if (selectedSize !== "all") {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q)
      );
    }

    if (sortBy === "combo") {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes("combo") ||
          p.name.toLowerCase().includes("2-piece") ||
          p.name.toLowerCase().includes("set") ||
          (p.badge && p.badge.toLowerCase().includes("combo"))
      );
    } else if (sortBy === "sale") {
      list = list
        .filter((p) => p.mrp > p.price || (p.badge && (p.badge.includes("%") || p.badge.includes("LOOT"))))
        .sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
    } else if (sortBy === "low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, activePill, searchQuery, sortBy, selectedSize]);

  return (
    <div className="pb-20 md:pb-12">
      {/* Header Strip */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="text-xs text-slate-500 mb-1">
            <Link href="/" className="hover:text-amber-700">
              Home
            </Link>{" "}
            / <span className="text-slate-900 font-semibold">Shop</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
              Shop All Collections
            </h1>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold tabular-nums">
              {filteredProducts.length} Items
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Category & Budget Pills */}
      <div className="sticky top-[90px] md:top-[101px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {FILTER_PILLS.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setActivePill(pill.id)}
              className={`px-4 h-9 rounded-full text-xs font-bold whitespace-nowrap transition ${
                activePill === pill.id
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Sort Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search suits, kurtis, coat pant, hoodies, kids gown..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            className="h-11 px-4 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold inline-flex items-center gap-2 hover:bg-slate-50"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Size{selectedSize !== "all" ? `: ${selectedSize}` : ""}</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "popular" | "combo" | "sale" | "low" | "high")
            }
            aria-label="Sort products"
            className="h-11 px-3.5 py-2 leading-normal rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold focus:outline-none focus:border-amber-600 cursor-pointer"
          >
            <option value="popular">Sort: Popular</option>
            <option value="combo">Sort: Combo Deals</option>
            <option value="sale">Sort: On Sale</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid or Friendly Empty State */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center space-y-4">
            <h2 className="font-heading font-bold text-xl text-slate-900">
              Looking for something specific?
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              We add fresh stock daily in our Dwarka Sector 1 store! Message us on WhatsApp and our team will send you live photos &amp; prices right away.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={getWhatsAppUrl(
                  `Hi Lord Shiv Collection! I am looking for: ${searchQuery || activePill}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 h-11 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:bg-[#20bd5a] transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Ask on WhatsApp (9311921785)</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setActivePill("all");
                  setSearchQuery("");
                  setSelectedSize("all");
                }}
                className="px-5 h-11 rounded-xl border border-slate-300 text-slate-800 text-sm font-bold hover:bg-slate-50"
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom-Sheet Size Filter Drawer */}
      <AnimatePresence>
        {filterSheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterSheetOpen(false)}
              className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-0 inset-x-0 z-50 bg-white rounded-t-2xl p-5 shadow-2xl border-t border-slate-200 max-w-lg mx-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-lg text-slate-900">
                  Filter by Size
                </h3>
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {["all", "S", "M", "L", "XL", "XXL", "28", "30", "32", "38", "40", "42"].map(
                  (sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setSelectedSize(sz);
                        setFilterSheetOpen(false);
                      }}
                      className={`min-w-[44px] h-11 px-3 rounded-xl text-xs font-bold border transition ${
                        selectedSize === sz
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-800 border-slate-300 hover:border-amber-600"
                      }`}
                    >
                      {sz === "all" ? "All Sizes" : sz}
                    </button>
                  )
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-sm text-slate-500">
          Loading collections...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
