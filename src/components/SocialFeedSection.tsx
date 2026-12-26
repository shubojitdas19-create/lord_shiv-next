"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { SOCIAL_FEED, type SocialMediaPost, type SocialPlatform } from "@/data/socialFeed";
import { VideoLightboxModal } from "./VideoLightboxModal";

type FilterTab = "all" | SocialPlatform;

const PLATFORM_BADGE: Record<SocialPlatform, { label: string; bg: string }> = {
  youtube: { label: "YouTube", bg: "bg-red-600 text-white" },
  instagram: { label: "Instagram", bg: "bg-gradient-to-r from-pink-600 to-amber-500 text-white" },
  facebook: { label: "Facebook", bg: "bg-blue-600 text-white" },
};

export function SocialFeedSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedPost, setSelectedPost] = useState<SocialMediaPost | null>(null);

  const filtered =
    activeTab === "all"
      ? SOCIAL_FEED
      : SOCIAL_FEED.filter((item) => item.platform === activeTab);

  return (
    <section
      id="social-feed"
      className="bg-white border-y border-slate-200 py-8 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900">
              Watch &amp; Shop — Live Reels &amp; Updates
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Tap any in-store video to preview the outfit &amp; order directly on WhatsApp
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(
              [
                { id: "all", label: "All Updates" },
                { id: "youtube", label: "YouTube" },
                { id: "instagram", label: "Instagram" },
                { id: "facebook", label: "Facebook" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 h-9 rounded-full text-xs font-bold whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Video Cards Strip on Mobile, 5-Col Grid on Desktop */}
        <div className="flex lg:grid lg:grid-cols-5 gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {filtered.map((post, idx) => {
            const badge = PLATFORM_BADGE[post.platform];
            return (
              <motion.button
                key={post.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => setSelectedPost(post)}
                className="group snap-start shrink-0 w-[210px] sm:w-[230px] lg:w-auto text-left rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 relative aspect-[9/14] shadow-sm hover:shadow-lg hover:border-amber-500 transition-all"
              >
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/30" />

                {/* Top-left Platform Badge */}
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-extrabold shadow-sm ${badge.bg}`}
                >
                  {badge.label}
                </span>

                {/* Centered Play Button */}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/85 backdrop-blur-xs text-slate-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-slate-900 ml-0.5" />
                  </span>
                </span>

                {/* Bottom Offer Tag & Title */}
                <div className="absolute bottom-3 left-3 right-3 space-y-1.5">
                  <span className="inline-block px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-extrabold leading-tight">
                    {post.offerTag}
                  </span>
                  <p className="text-white text-xs font-bold leading-snug line-clamp-2">
                    {post.title}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <VideoLightboxModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </section>
  );
}
