"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, PlaySquare, ShoppingBag } from "lucide-react";
import { getWhatsAppUrl } from "@/data/store";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalCount, openCart } = useCart();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] px-2 grid grid-cols-5 items-center"
    >
      <Link
        href="/"
        className={`flex flex-col items-center justify-center gap-0.5 h-12 rounded-xl text-[11px] font-semibold transition ${
          pathname === "/" ? "text-amber-700" : "text-slate-600"
        }`}
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </Link>

      <Link
        href="/shop"
        className={`flex flex-col items-center justify-center gap-0.5 h-12 rounded-xl text-[11px] font-semibold transition ${
          pathname.startsWith("/shop") ? "text-amber-700" : "text-slate-600"
        }`}
      >
        <LayoutGrid className="w-5 h-5" />
        <span>Shop</span>
      </Link>

      {/* CENTER: Highlighted Elevated Original WhatsApp Logo */}
      <div className="flex flex-col items-center justify-center relative">
        <span
          aria-hidden="true"
          className="absolute -top-6 w-14 h-14 rounded-full bg-[#25D366]/35 animate-ping"
        />
        <a
          href={getWhatsAppUrl("Hi Lord Shiv Collection! I want to order.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          className="relative -mt-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white flex items-center justify-center shadow-[0_6px_22px_rgba(37,211,102,0.55)] ring-4 ring-white border-2 border-amber-300 active:scale-95 transition"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>
        <span className="text-[10px] font-extrabold text-[#15803D] mt-0.5 tracking-tight">
          Order
        </span>
      </div>

      <Link
        href="/#live-sale"
        className="relative flex flex-col items-center justify-center gap-0.5 h-12 rounded-xl text-[11px] font-semibold text-slate-600 hover:text-red-600 transition"
      >
        <div className="relative">
          <PlaySquare className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-red-600 animate-ping" />
          <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-red-600" />
        </div>
        <span>Live</span>
      </Link>

      <button
        type="button"
        onClick={openCart}
        className="relative flex flex-col items-center justify-center gap-0.5 h-12 rounded-xl text-[11px] font-semibold text-slate-600 hover:text-slate-900 transition"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {totalCount > 0 && (
            <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {totalCount}
            </span>
          )}
        </div>
        <span>Bag</span>
      </button>
    </nav>
  );
}
