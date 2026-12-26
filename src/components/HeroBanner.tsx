"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Tag } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/40 to-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Copy */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easeOut }}
          className="lg:col-span-6 space-y-4 md:space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              STARTING AT ₹99
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              LIVE 10:30 AM • 3 PM • 6 PM
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 leading-[1.15] tracking-tight">
            Trendy Men, Women &amp; Kids Fashion —{" "}
            <span className="text-amber-700 underline decoration-amber-400/60 decoration-4 underline-offset-4">
              Sabse Saste Deals!
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
            Direct Delhi wholesale &amp; retail pricing on festive suits, kurtis, coat-pant sets, winter hoodies &amp; kids party wear.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              10K+ Happy Buyers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Free Shipping All India
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              COD Available
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-slate-900 text-white text-sm font-bold shadow-md hover:bg-slate-800 active:scale-[0.98] transition"
            >
              <span>Shop Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/shop?maxPrice=999"
              className="inline-flex items-center justify-center gap-2 px-5 h-12 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm font-bold hover:border-amber-600 hover:bg-amber-50/50 active:scale-[0.98] transition"
            >
              <Tag className="w-4 h-4 text-red-600" />
              <span>Under ₹999</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Visual Showcase */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: easeOut }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg p-2.5 sm:p-3">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden bg-slate-100">
              <img
                src="/images/stitch/image_1.webp"
                alt="Lord Shiv Collection men, women, and kids festive fashion"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />

              {/* Top-left rating badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[11px] font-bold text-slate-900 shadow-sm">
                ★ 4.9 Rated • Dwarka Sec-1, Delhi
              </div>

              {/* Bottom labels */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-white/95 text-[11px] font-bold text-slate-900">
                  Festive &amp; Daily Arrivals
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[11px] font-extrabold">
                  Save Up To 67%
                </span>
              </div>
            </div>

            {/* Floating Price Pills */}
            <div className="grid grid-cols-3 gap-2 pt-2.5">
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-xl bg-slate-50 border border-slate-200 py-2 px-2 text-center"
              >
                <span className="block text-[11px] text-slate-500 font-medium">T-Shirts</span>
                <span className="font-heading font-extrabold text-sm sm:text-base text-slate-900 tabular-nums">
                  ₹99
                </span>
              </motion.div>
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.2, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-xl bg-amber-50 border border-amber-200 py-2 px-2 text-center"
              >
                <span className="block text-[11px] text-amber-800 font-semibold">Ladies Suits</span>
                <span className="font-heading font-extrabold text-sm sm:text-base text-amber-900 tabular-nums">
                  From ₹349
                </span>
              </motion.div>
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.4, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-xl bg-slate-50 border border-slate-200 py-2 px-2 text-center"
              >
                <span className="block text-[11px] text-slate-500 font-medium">Coat Pant</span>
                <span className="font-heading font-extrabold text-sm sm:text-base text-slate-900 tabular-nums">
                  ₹1,499
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
