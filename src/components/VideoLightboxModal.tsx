"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, ShoppingBag, X } from "lucide-react";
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
  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [post, onClose]);

  const isVertical = post?.format === "reel";

  return (
    <AnimatePresence>
      {post && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={post.title}
            className="fixed inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 top-1/2 -translate-y-1/2 z-50 w-auto sm:w-full sm:max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 max-h-[92dvh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wide text-amber-700 block">
                  {post.timingOrDate}
                </span>
                <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 truncate">
                  {post.title}
                </h3>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open on ${post.platform}`}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video preview"
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* On-Site Embedded Video Player */}
            <div className="relative bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
              <div
                className={
                  isVertical
                    ? "w-full max-w-[340px] aspect-[9/14] max-h-[54dvh] mx-auto"
                    : "w-full aspect-video"
                }
              >
                <iframe
                  key={post.id}
                  src={post.embedUrl}
                  title={post.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="w-full px-3.5 py-2 bg-slate-900/95 flex items-center justify-between gap-2 text-[11px]">
                <span className="px-2 py-0.5 rounded bg-red-600 text-white font-extrabold">
                  {post.offerTag}
                </span>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 font-semibold hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  <span>Not loading? Open directly</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Pinned Conversion Action Bar */}
            <div className="p-3.5 sm:p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5 shrink-0">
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
