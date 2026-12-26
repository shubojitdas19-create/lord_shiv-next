"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone, Play, ExternalLink } from "lucide-react";
import { STORE_INFO, getWhatsAppUrl } from "@/data/store";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export default function ContactPage() {
  return (
    <div className="pb-24 md:pb-14">
      {/* Hero Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">
            WHOLESALE &amp; RETAIL • OPEN ALL DAYS
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2">
            Visit or Message Lord Shiv Collection
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Have a question about sizes, bulk wholesale orders, or today&apos;s Live Sale stock? Reach us directly on WhatsApp or visit our Dwarka Sector 1 showroom.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* 3 Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.a
            whileHover={{ y: -2 }}
            href={getWhatsAppUrl("Hi Lord Shiv Collection! I want to place an order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-[#25D366] text-white p-5 shadow-sm flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase opacity-90">
                Primary WhatsApp Orders
              </span>
              <p className="font-heading font-extrabold text-xl">
                {STORE_INFO.phones.displayPrimary}
              </p>
              <span className="text-xs underline">Tap to Chat on WhatsApp →</span>
            </div>
          </motion.a>

          <motion.a
            whileHover={{ y: -2 }}
            href={getWhatsAppUrl(
              "Hi! I want to enquire about wholesale/retail stock.",
              STORE_INFO.phones.secondaryWhatsapp
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex items-center gap-4 hover:border-amber-500 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#25D366] flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase text-slate-500">
                WhatsApp &amp; Wholesale
              </span>
              <p className="font-heading font-extrabold text-xl text-slate-900">
                {STORE_INFO.phones.displaySecondary}
              </p>
              <span className="text-xs font-semibold text-amber-700">
                Message for Bulk Rates →
              </span>
            </div>
          </motion.a>

          <motion.a
            whileHover={{ y: -2 }}
            href={`tel:+91${STORE_INFO.phones.callNumber}`}
            className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex items-center gap-4 hover:border-amber-500 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase text-slate-500">
                Direct Store Call
              </span>
              <p className="font-heading font-extrabold text-xl text-slate-900">
                {STORE_INFO.phones.callNumber}
              </p>
              <span className="text-xs font-semibold text-slate-600">
                {STORE_INFO.email}
              </span>
            </div>
          </motion.a>
        </div>

        {/* Dwarka Showroom + Daily Live Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-2 text-amber-700 text-xs font-extrabold uppercase">
              <MapPin className="w-4 h-4" />
              <span>Dwarka Sector 1 Showroom</span>
            </div>
            <h2 className="font-heading font-bold text-2xl text-slate-900">
              {STORE_INFO.address}
            </h2>
            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Clock className="w-4 h-4 text-emerald-600" />
                {STORE_INFO.hours}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Mail className="w-4 h-4 text-amber-600" />
                {STORE_INFO.email}
              </span>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 h-11 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition"
              >
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-red-600 to-orange-500 text-white rounded-2xl p-6 space-y-4 shadow-md">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-red-600 text-xs font-extrabold">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
              DAILY LIVE SHOWS
            </span>
            <h2 className="font-heading font-extrabold text-2xl">
              {STORE_INFO.liveTimings.join("  •  ")}
            </h2>
            <p className="text-xs sm:text-sm text-white/90">
              Follow our official channels for daily live stock demos, counter deals, and parcel dispatch updates.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={STORE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white text-red-600 text-xs font-extrabold"
              >
                <Play className="w-3.5 h-3.5 fill-red-600" />
                <span>YouTube</span>
              </a>
              <a
                href={STORE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white/20 text-white text-xs font-bold border border-white/30"
              >
                <span>Instagram</span>
              </a>
              <a
                href={STORE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white/20 text-white text-xs font-bold border border-white/30"
              >
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
