"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppOrderModal } from "./WhatsAppOrderModal";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Free Size");
  const [liked, setLiked] = useState(false);
  const [waOpen, setWaOpen] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35 }}
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-amber-500/60 hover:shadow-md transition-all duration-200"
    >
      {/* Portrait Image + Discount & Wishlist */}
      <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-extrabold shadow-xs pointer-events-none">
            {product.badge}
          </span>
        )}
        <motion.button
          whileTap={{ scale: 0.82 }}
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-label={liked ? "Remove from saved" : "Save outfit"}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs shadow-xs flex items-center justify-center text-slate-600 hover:text-red-600 transition"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              liked ? "fill-red-600 text-red-600" : ""
            }`}
          />
        </motion.button>
      </div>

      {/* Details */}
      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <Link
            href={`/product/${product.slug}`}
            className="text-[13px] sm:text-sm font-semibold text-slate-900 line-clamp-2 hover:text-amber-700 leading-snug"
          >
            {product.name}
          </Link>

          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="font-heading font-extrabold text-base sm:text-lg text-slate-900 tabular-nums">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-slate-400 line-through tabular-nums">
              ₹{product.mrp.toLocaleString("en-IN")}
            </span>
          </div>

          <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">
            COD Available
          </p>

          {/* Interactive Quick Size Picker */}
          <div className="flex flex-wrap gap-1 mt-2">
            {product.sizes.slice(0, 5).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition ${
                  selectedSize === sz
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:border-amber-500"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Action Row */}
        <div className="flex items-center gap-1.5 pt-1">
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, selectedSize)}
            className="flex-1 h-10 sm:h-11 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.inStock ? `Add (${selectedSize})` : "Out of Stock"}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            disabled={!product.inStock}
            onClick={() => setWaOpen(true)}
            aria-label={`Order ${product.name} on WhatsApp`}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 hover:bg-[#20bd5a] transition shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      <WhatsAppOrderModal
        open={waOpen}
        onClose={() => setWaOpen(false)}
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
    </motion.article>
  );
}
