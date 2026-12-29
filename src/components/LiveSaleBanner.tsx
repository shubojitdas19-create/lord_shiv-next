"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play, Clock } from "lucide-react";
import { STORE_INFO, getWhatsAppUrl } from "@/data/store";
import { WhatsAppIcon } from "./WhatsAppIcon";

function getCountdownToNextLive(): string {
  const now = new Date();
  // Daily shows at 11:00, 15:00, 18:00 local time
  const slots = [
    { h: 11, m: 0 },
    { h: 15, m: 0 },
    { h: 18, m: 0 },
  ];

  let nextShow: Date | null = null;
  for (const s of slots) {
    const candidate = new Date(now);
    candidate.setHours(s.h, s.m, 0, 0);
    if (candidate.getTime() > now.getTime()) {
      nextShow = candidate;
      break;
    }
  }

  if (!nextShow) {
    nextShow = new Date(now);
    nextShow.setDate(now.getDate() + 1);
    nextShow.setHours(11, 0, 0, 0);
  }

  const diff = Math.max(0, nextShow.getTime() - now.getTime());
  const hrs = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function LiveSaleBanner() {
  const [countdown, setCountdown] = useState("01:45:00");

  useEffect(() => {
    const syncId = setTimeout(() => {
      setCountdown(getCountdownToNextLive());
    }, 0);
    const id = setInterval(() => {
      setCountdown(getCountdownToNextLive());
    }, 1000);
    return () => {
      clearTimeout(syncId);
      clearInterval(id);
    };
  }, []);

  return (
    <section id="live-sale" className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white p-5 sm:p-7 lg:p-8 shadow-lg"
      >
        {/* Diagonal Shimmer Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer-sweep"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          {/* Left Content */}
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-red-600 text-xs font-extrabold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                LIVE DAILY
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/35 backdrop-blur-xs text-white text-xs font-bold tabular-nums">
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                NEXT LIVE IN {countdown}
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl leading-tight">
              DAILY LIVE SALE — SABSE SASTE RATES!
            </h2>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              Watch live stock demos on YouTube &amp; book your piece on WhatsApp before it sells out.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {STORE_INFO.liveTimings.map((time, idx) => (
                <span
                  key={time}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold ${
                    idx === 1
                      ? "bg-amber-300 text-slate-950"
                      : "bg-white/20 text-white border border-white/25"
                  }`}
                >
                  {time}
                  {idx === 1 ? " SPECIAL" : ""}
                </span>
              ))}
            </div>
          </div>

          {/* Right Lead-Gen CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <a
              href={STORE_INFO.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 h-12 rounded-xl bg-white text-red-600 text-sm font-extrabold shadow-md hover:bg-slate-50 active:scale-[0.98] transition"
            >
              <Play className="w-4 h-4 fill-red-600" />
              <span>Watch Live on YouTube</span>
            </a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              href={getWhatsAppUrl(
                "Hi Lord Shiv Collection! Please add me to your Daily Live Sale WhatsApp alerts."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 h-12 rounded-xl bg-[#25D366] text-white text-sm font-extrabold shadow-md hover:bg-[#20bd5a] transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Get WhatsApp Live Alert</span>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
