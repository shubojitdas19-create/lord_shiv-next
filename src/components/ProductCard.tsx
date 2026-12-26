"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { getWhatsAppUrl } from "@/data/store";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const whatsappHref = getWhatsAppUrl(
    `Hi Lord Shiv Collection! I want to order:\n*${product.name}*\nPrice: ₹${product.price}\nSizes available: ${product.sizes.join(", ")}`
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35 }}
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-amber-500/60 hover:shadow-md transition-all duration-200"
    >
      {/* Portrait Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] bg-slate-100 overflow-hidden block"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-extrabold shadow-xs">
            {product.badge}
          </span>
        )}
      </Link>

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
            Free Delivery • COD
          </p>
          <p className="text-[11px] text-slate-500 mt-1 truncate">
            {product.sizes.join(" • ")}
          </p>
        </div>

        {/* Action Row */}
        <div className="flex items-center gap-1.5 pt-1">
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => addToCart(product, product.sizes[0])}
            className="flex-1 h-10 sm:h-11 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold hover:bg-slate-800 transition"
          >
            Add to Bag
          </motion.button>
          <motion.a
            whileTap={{ scale: 0.94 }}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 hover:bg-[#20bd5a] transition"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}
