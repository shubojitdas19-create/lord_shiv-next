"use client";

import React from "react";
import Link from "next/link";
import { PRODUCTS, type Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function TrendingProducts({ products = PRODUCTS }: { products?: Product[] }) {
  return (
    <section id="trending" className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900">
            Trending &amp; Best Sellers
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Wholesale rates • Cash on Delivery (COD) Available
          </p>
        </div>
        <Link
          href="/shop"
          className="text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-800 whitespace-nowrap"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
