"use client";

import React, { useState } from "react";
import Link from "next/link";
import { STORE_INFO } from "@/data/store";
import { PolicyModal, type PolicyTopic } from "./PolicyModal";

export function Footer() {
  const [policy, setPolicy] = useState<PolicyTopic>(null);

  return (
    <>
      <footer className="bg-slate-900 text-slate-300 pt-12 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt={STORE_INFO.name}
                className="w-11 h-11 rounded-full object-cover border border-amber-500/50"
              />
              <div>
                <h3 className="font-heading font-bold text-white text-lg">
                  Lord Shiv Collection
                </h3>
                <p className="text-xs text-amber-400 font-semibold">
                  Best Price • Trusted Delhi Shop
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {STORE_INFO.tagline}. Wholesale &amp; retail fashion for Men, Women &amp; Kids with Pan-India Delivery &amp; COD Available.
            </p>
          </div>

          {/* Shop Categories */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-3">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/shop?category=women" className="hover:text-amber-400 transition">
                  Women&apos;s Suits &amp; Kurtis
                </Link>
              </li>
              <li>
                <Link href="/shop?category=men" className="hover:text-amber-400 transition">
                  Men&apos;s T-Shirts &amp; Coat Pant
                </Link>
              </li>
              <li>
                <Link href="/shop?category=kids" className="hover:text-amber-400 transition">
                  Kids&apos; Party &amp; Winter Wear
                </Link>
              </li>
              <li>
                <Link href="/shop?maxPrice=999" className="hover:text-amber-400 transition">
                  Under ₹999 Budget Deals
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Help */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-3">
              Policies &amp; Help
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => setPolicy("shipping")}
                  className="hover:text-amber-400 transition"
                >
                  Delivery &amp; COD Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicy("exchange")}
                  className="hover:text-amber-400 transition"
                >
                  7-Day Exchange Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicy("privacy")}
                  className="hover:text-amber-400 transition"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-400 transition">
                  Contact &amp; Dwarka Store Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow & Store */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm">
              Follow Daily Live Sales
            </h4>
            <div className="flex flex-wrap gap-2">
              <a
                href={STORE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition"
              >
                YouTube Live
              </a>
              <a
                href={STORE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-semibold hover:bg-slate-700 transition"
              >
                Instagram
              </a>
              <a
                href={STORE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-semibold hover:bg-slate-700 transition"
              >
                Facebook
              </a>
            </div>
            <p className="text-xs text-slate-400">
              {STORE_INFO.address}
              <br />
              WhatsApp: {STORE_INFO.phones.displayPrimary} / {STORE_INFO.phones.displaySecondary}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          © 2026 {STORE_INFO.name} • {STORE_INFO.shortAddress}. All rights reserved.
        </div>
      </footer>

      <PolicyModal topic={policy} onClose={() => setPolicy(null)} />
    </>
  );
}
