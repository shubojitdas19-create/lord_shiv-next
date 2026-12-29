"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { getWhatsAppUrl } from "@/data/store";
import { submitStoreLead } from "@/lib/api/client";
import { WhatsAppIcon } from "./WhatsAppIcon";

export interface WhatsAppOrderItem {
  name: string;
  slug: string;
  size: string;
  quantity: number;
  price: number;
}

const CUSTOMER_STORAGE_KEY = "lord_shiv_customer_v1";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.lordshivcollection.in";

export function WhatsAppOrderModal({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: WhatsAppOrderItem[];
}) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => {
      try {
        const saved = localStorage.getItem(CUSTOMER_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.name) setCustomerName(parsed.name);
          if (parsed.phone) setCustomerPhone(parsed.phone);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => clearTimeout(id);
  }, [open]);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (cleanPhone.length !== 10) {
      setError("Please enter a valid 10-digit WhatsApp/Mobile number.");
      return;
    }

    try {
      localStorage.setItem(
        CUSTOMER_STORAGE_KEY,
        JSON.stringify({ name: cleanName, phone: cleanPhone })
      );
    } catch {
      // ignore storage errors
    }

    const itemLines = items
      .map(
        (i) =>
          `• *${i.name}*\n  Size: ${i.size} | Qty: ${i.quantity} | Price: ₹${
            i.price * i.quantity
          }\n  Link: ${SITE_URL}/product/${i.slug}`
      )
      .join("\n\n");

    const message = `Hi Lord Shiv Collection! I want to place an order:\n\n*Customer Name:* ${cleanName}\n*Phone Number:* ${cleanPhone}\n\n*Order Details:*\n${itemLines}\n\n*Total Amount:* ₹${totalAmount.toLocaleString(
      "en-IN"
    )}\nPlease confirm availability & COD/delivery.`;

    // Log lead to saas-commerce backend in background
    submitStoreLead({
      name: cleanName,
      phone: cleanPhone,
      message: `WhatsApp Order Request: ${items
        .map((i) => `${i.name} (${i.size} x${i.quantity})`)
        .join(", ")} — ₹${totalAmount}`,
    });

    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-md mx-auto bg-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <h3 className="font-heading font-bold text-lg text-slate-900">
                  Order on WhatsApp
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close WhatsApp order modal"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 mb-4 text-xs space-y-1">
              {items.map((item, idx) => (
                <div key={`${item.slug}-${item.size}-${idx}`} className="flex justify-between gap-2">
                  <span className="font-semibold text-slate-800 truncate">
                    {item.name} ({item.size}) × {item.quantity}
                  </span>
                  <span className="font-bold text-slate-900 shrink-0 tabular-nums">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            {error && (
              <p className="mb-3 text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <form onSubmit={handleConfirm} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#25D366]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  10-Digit Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#25D366]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#25D366] text-white text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition shadow-sm"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send Order Details on WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
