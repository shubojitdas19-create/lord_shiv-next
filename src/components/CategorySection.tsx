"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/data/store";

export function CategorySection() {
  return (
    <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900">
            Shop by Category
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Men, Women &amp; Kids collections at direct wholesale prices
          </p>
        </div>
        <Link
          href="/shop"
          className="text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-800 whitespace-nowrap"
        >
          View All →
        </Link>
      </div>

      {/* Horizontal snap-scroll on mobile, 6-col grid on desktop */}
      <div className="flex lg:grid lg:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
        {CATEGORIES.map((cat, idx) => {
          const href =
            cat.slug === "under-999"
              ? "/shop?maxPrice=999"
              : `/shop?category=${cat.slug}`;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="snap-start shrink-0 w-[132px] sm:w-[155px] lg:w-auto"
            >
              <Link
                href={href}
                className="group block rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-amber-500 hover:shadow-md transition-all duration-200"
              >
                <div className="relative h-32 sm:h-36 overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    alt={`${cat.name} — ${cat.description}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {cat.badge && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-extrabold shadow-xs">
                      {cat.badge}
                    </span>
                  )}
                </div>
                <div className="p-2.5 sm:p-3">
                  <h3 className="font-heading font-bold text-sm text-slate-900 group-hover:text-amber-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                    From ₹{cat.startingPrice}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
