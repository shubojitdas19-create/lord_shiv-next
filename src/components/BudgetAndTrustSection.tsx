"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Banknote, MapPin, PackageCheck, Phone, ShieldCheck, Truck } from "lucide-react";
import { STORE_INFO } from "@/data/store";

export function BudgetAndTrustSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Budget Deals */}
      <section id="budget-deals">
        <div className="flex items-end justify-between mb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
              Value Picks
            </span>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900">
              Sabse Saste Budget Deals
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-800"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/shop?maxPrice=499"
            className="group rounded-2xl bg-amber-50 border border-amber-200 p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-amber-400 hover:shadow-md transition"
          >
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-200 text-amber-900 text-[10px] font-extrabold">
                POCKET FRIENDLY • FROM ₹99
              </span>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                Under ₹499 Deals →
              </h3>
              <p className="text-xs text-slate-600">
                Cotton T-shirts, daily kurtis &amp; budget picks
              </p>
            </div>
            <img
              src="/images/stitch/image_13.png"
              alt="Under ₹499 cotton T-shirts"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border border-amber-200 shrink-0 group-hover:scale-105 transition-transform"
            />
          </Link>

          <Link
            href="/shop?maxPrice=999"
            className="group rounded-2xl bg-red-50 border border-red-200 p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-red-400 hover:shadow-md transition"
          >
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-extrabold">
                FESTIVE &amp; WINTER • SAVE 60%
              </span>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                Under ₹999 Party &amp; Winter →
              </h3>
              <p className="text-xs text-slate-600">
                Designer suits, fleece hoodies &amp; kids party gowns
              </p>
            </div>
            <img
              src="/images/stitch/image_8.png"
              alt="Under ₹999 party and winter outfits"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border border-red-200 shrink-0 group-hover:scale-105 transition-transform"
            />
          </Link>
        </div>
      </section>

      {/* 4 Trust Badges */}
      <section id="trust-badges">
        <div className="mb-4">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
            Trusted Across India
          </span>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900">
            Why Shop With Lord Shiv Collection
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              icon: Banknote,
              tag: "Safe Pay",
              title: "Cash on Delivery",
              desc: "Pay safely in cash when your parcel arrives",
              color: "text-emerald-600 bg-emerald-50",
            },
            {
              icon: Truck,
              tag: "Zero Fee",
              title: "Free All-India Delivery",
              desc: "No hidden shipping fee on any order",
              color: "text-amber-600 bg-amber-50",
            },
            {
              icon: ShieldCheck,
              tag: "Delhi Store",
              title: "100% Trusted Shop",
              desc: "Direct showroom & wholesale in Dwarka Sec-1",
              color: "text-slate-800 bg-slate-100",
            },
            {
              icon: PackageCheck,
              tag: "Live Proof",
              title: "Daily Dispatch Proof",
              desc: "Real packing & tracking updates shared daily",
              color: "text-red-600 bg-red-50",
            },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {card.tag}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Visit Dwarka Sector 1 Showroom */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
              Visit Our Delhi Store
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Open 9 AM – 10 PM
            </span>
          </div>
          <h2 className="font-heading font-bold text-xl text-slate-900">
            Dwarka Sector 1 Showroom
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {STORE_INFO.address} • Wholesale, Retail &amp; Video Call Shopping
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={`tel:+91${STORE_INFO.phones.displayPrimary}`}
            className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition"
          >
            <Phone className="w-4 h-4" />
            <span>Call {STORE_INFO.phones.displayPrimary}</span>
          </a>
          <a
            href={STORE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-bold hover:bg-slate-50 transition"
          >
            <MapPin className="w-4 h-4 text-red-600" />
            <span>Get Directions</span>
          </a>
        </div>
      </section>
    </div>
  );
}
