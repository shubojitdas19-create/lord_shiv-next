"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STORE_INFO } from "@/data/store";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppOrderModal } from "./WhatsAppOrderModal";

export function CartDrawer() {
  const { items, isCartOpen, closeCart, updateQuantity, removeFromCart, subtotal, totalCount } =
    useCart();
  const [waOpen, setWaOpen] = useState(false);

  return (
    <>
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-slate-900" />
                <h2 className="font-heading font-bold text-lg text-slate-900">
                  Your Bag ({totalCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* COD Notice Banner */}
            <div className="bg-emerald-50 border-b border-emerald-200 px-5 py-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Cash on Delivery (COD) Available • ₹{STORE_INFO.codCharge} COD fee (₹0 on UPI)</span>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-slate-900 text-base">
                      Your shopping bag is empty
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      Explore Sabse Saste Suits, Kurtis, Coats &amp; Kids Wear starting at ₹99.
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="inline-flex items-center justify-center px-6 h-11 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-3.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-24 rounded-lg object-cover bg-white border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${item.product.slug}`}
                            onClick={closeCart}
                            className="text-sm font-semibold text-slate-900 line-clamp-2 hover:text-amber-700"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id, item.size)}
                            aria-label="Remove item"
                            className="text-slate-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-semibold text-slate-600">
                          Size: {item.size}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-slate-300 rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.size, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.size, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-bold text-slate-900 text-sm tabular-nums">
                          ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-white space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 font-medium">Cash on Delivery</span>
                  <span className="text-emerald-700 font-bold">COD Available (₹{STORE_INFO.codCharge})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-base text-slate-900">
                    Total Payable
                  </span>
                  <span className="font-heading font-extrabold text-xl text-slate-900 tabular-nums">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full h-12 rounded-xl bg-slate-900 text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-800 active:scale-[0.99] transition"
                >
                  <span>Proceed to 1-Page Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setWaOpen(true)}
                  className="w-full h-11 rounded-xl bg-[#25D366] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Or Order Full Bag on WhatsApp</span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
    <WhatsAppOrderModal
      open={waOpen}
      onClose={() => setWaOpen(false)}
      items={items.map((i) => ({
        name: i.product.name,
        slug: i.product.slug,
        size: i.size,
        quantity: i.quantity,
        price: i.product.price,
      }))}
    />
    </>
  );
}
