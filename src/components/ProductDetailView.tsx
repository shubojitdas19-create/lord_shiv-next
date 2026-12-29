"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Ruler, ShieldCheck, ShoppingBag, Truck, X } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ProductCard } from "./ProductCard";
import { WhatsAppOrderModal } from "./WhatsAppOrderModal";

export function ProductDetailView({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(product.gallery[0] || product.image);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Free Size");
  const [activeTab, setActiveTab] = useState<"fabric" | "size" | "delivery">("fabric");
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);

  const savings = Math.max(0, product.mrp - product.price);
  const discountPct = Math.round((savings / product.mrp) * 100);

  return (
    <div className="pb-28 md:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
          <Link href="/" className="hover:text-amber-700">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-amber-700">
            Shop
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-xs"
            >
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {savings > 0 && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-extrabold shadow-sm">
                  Save ₹{savings} • {discountPct}% OFF
                </span>
              )}
            </motion.div>

            {product.gallery.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar">
                {product.gallery.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                      selectedImage === img
                        ? "border-amber-600 shadow-sm"
                        : "border-slate-200 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details & Actions */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 text-[11px] font-extrabold uppercase">
                {product.category} • {product.colorTag}
              </span>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mt-2 leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Price Block */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="font-heading font-extrabold text-3xl text-slate-900 tabular-nums">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-base text-slate-400 line-through tabular-nums">
                  ₹{product.mrp.toLocaleString("en-IN")}
                </span>
                {discountPct > 0 && (
                  <span className="text-xs font-extrabold text-red-600">
                    ({discountPct}% OFF)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">Inclusive of all taxes • Wholesale direct price</p>
            </div>

            {/* Assurance Box */}
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2 text-xs sm:text-sm font-semibold text-emerald-900">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Cash on Delivery (COD) Available (₹100 COD charge)</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pan-India Delivery • Dispatched in 24–48 hrs</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Dispatched from Dwarka Sector 1, New Delhi</span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">
                  Select Size: <span className="text-amber-700">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeModalOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] h-11 px-3 rounded-xl text-sm font-bold border-2 transition ${
                      selectedSize === size
                        ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                        : "bg-white text-slate-800 border-slate-200 hover:border-amber-500"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop Dual Action Buttons */}
            <div className="hidden md:flex gap-3 pt-2">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => setWaModalOpen(true)}
                className="flex-1 h-12 rounded-xl bg-[#25D366] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm hover:bg-[#20bd5a] transition disabled:opacity-50"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Order on WhatsApp</span>
              </button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                disabled={!product.inStock}
                onClick={() => addToCart(product, selectedSize)}
                className="flex-1 h-12 rounded-xl bg-slate-900 text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm hover:bg-slate-800 transition disabled:opacity-50"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{product.inStock ? "Add to Bag" : "Out of Stock"}</span>
              </motion.button>
            </div>

            {/* 3-Tab Product Info */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-xs font-bold">
                {(
                  [
                    { id: "fabric", label: "Fabric & Care" },
                    { id: "size", label: "Size & Fit" },
                    { id: "delivery", label: "Delivery" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`py-3 text-center transition ${
                      activeTab === t.id
                        ? "bg-white text-slate-900 border-b-2 border-amber-600"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="p-4 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2">
                {activeTab === "fabric" && (
                  <>
                    <p>
                      <strong>Material:</strong> {product.fabric}
                    </p>
                    <p>{product.description}</p>
                  </>
                )}
                {activeTab === "size" && (
                  <p>
                    Standard Indian retail sizing. Available in {product.sizes.join(", ")}. If you are between two sizes, we recommend picking the larger size or messaging us on WhatsApp for exact measurements.
                  </p>
                )}
                {activeTab === "delivery" && (
                  <p>
                    Pan-India delivery available. Dispatched within 24–48 hours from Dwarka Sector 1, New Delhi with tracking proof. COD available (₹100 COD charge). 7-day easy size/defect exchange available.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 mb-4">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Dual Action Bar (above MobileBottomNav) */}
      <div className="md:hidden fixed bottom-16 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 flex gap-2.5 shadow-[0_-4px_12px_rgba(15,23,42,0.06)]">
        <button
          type="button"
          disabled={!product.inStock}
          onClick={() => setWaModalOpen(true)}
          className="flex-1 h-11 rounded-xl bg-[#25D366] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Order on WhatsApp</span>
        </button>
        <button
          type="button"
          disabled={!product.inStock}
          onClick={() => addToCart(product, selectedSize)}
          className="flex-1 h-11 rounded-xl bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{product.inStock ? "Add to Bag" : "Out of Stock"}</span>
        </button>
      </div>

      <WhatsAppOrderModal
        open={waModalOpen}
        onClose={() => setWaModalOpen(false)}
        items={[
          {
            name: product.name,
            slug: product.slug,
            size: selectedSize,
            quantity: 1,
            price: product.price,
          },
        ]}
      />

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeModalOpen(false)}
              className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-md mx-auto bg-white rounded-2xl p-5 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-bold text-lg text-slate-900">
                  Indian Size Guide
                </h3>
                <button
                  type="button"
                  onClick={() => setSizeModalOpen(false)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="text-xs text-slate-600 space-y-2">
                <p><strong>S (36):</strong> Bust/Chest 36 in</p>
                <p><strong>M (38):</strong> Bust/Chest 38 in</p>
                <p><strong>L (40):</strong> Bust/Chest 40 in</p>
                <p><strong>XL (42):</strong> Bust/Chest 42 in</p>
                <p><strong>XXL (44):</strong> Bust/Chest 44 in</p>
                <p className="pt-2 text-slate-500">
                  Kids sizes (22–32) correspond to approximate age 3–12 years. Message us on WhatsApp for exact length!
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
