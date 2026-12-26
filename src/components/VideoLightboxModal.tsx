"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Play, ShoppingBag, X } from "lucide-react";
import type { SocialMediaPost } from "@/data/socialFeed";
import { getWhatsAppUrl } from "@/data/store";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function VideoLightboxModal({
  post,
  onClose,
}: {
  post: SocialMediaPost | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {post && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 top-1/2 -translate-y-1/2 z-50 w-auto sm:w-full sm:max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
          >
            {/* Modal Header */}
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wide text-amber-700">
                  {post.timingOrDate}
                </span>
                <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 truncate">
                  {post.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video preview"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-100 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Video Preview */}
            <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
              <img
                src={post.thumbnail}
                alt={post.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white group"
              >
                <span className="w-16 h-16 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 fill-slate-900 ml-0.5" />
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-xs text-xs font-bold inline-flex items-center gap-1.5">
                  <span>Watch Full Video on {post.platform.toUpperCase()}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
              <div className="absolute bottom-3 left-3">
                <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-extrabold shadow-md">
                  {post.offerTag}
                </span>
              </div>
            </div>

            {/* Pinned Conversion Action Bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5">
              <a
                href={getWhatsAppUrl(
                  `Hi Lord Shiv Collection! I saw your ${post.platform} video "${post.title}" (${post.offerTag}). Please share details to order!`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Order This Outfit on WhatsApp</span>
              </a>
              {post.linkedProductSlug && (
                <Link
                  href={`/product/${post.linkedProductSlug}`}
                  onClick={onClose}
                  className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition shrink-0"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>View in Shop</span>
                </Link>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
