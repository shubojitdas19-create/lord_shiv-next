"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Truck, RefreshCw, ShieldCheck } from "lucide-react";

export type PolicyTopic = "shipping" | "exchange" | "privacy" | null;

export function PolicyModal({
  topic,
  onClose,
}: {
  topic: PolicyTopic;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {topic && (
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
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-lg mx-auto bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2 font-heading font-bold text-slate-900 text-lg">
                {topic === "shipping" && (
                  <>
                    <Truck className="w-5 h-5 text-amber-600" />
                    <span>Pan-India Delivery &amp; COD Policy</span>
                  </>
                )}
                {topic === "exchange" && (
                  <>
                    <RefreshCw className="w-5 h-5 text-amber-600" />
                    <span>7-Day Easy Exchange Policy</span>
                  </>
                )}
                {topic === "privacy" && (
                  <>
                    <ShieldCheck className="w-5 h-5 text-amber-600" />
                    <span>Privacy &amp; COD Trust Policy</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 text-sm text-slate-600 space-y-3 leading-relaxed">
              {topic === "shipping" && (
                <>
                  <p>
                    <strong>Pan-India Delivery &amp; COD Available:</strong> Orders are delivered across India. Cash on Delivery (COD) is available with a flat ₹100 COD charge (waived on prepaid UPI orders).
                  </p>
                  <p>
                    <strong>Fast Dispatch:</strong> Orders are packed daily at our Dwarka Sector 1, New Delhi showroom and dispatched within 24–48 hours with tracking proof shared on WhatsApp.
                  </p>
                </>
              )}
              {topic === "exchange" && (
                <>
                  <p>
                    <strong>Simple 7-Day Size &amp; Defect Exchange:</strong> If you receive a damaged item or need a different size, simply send an unboxing video/photo on WhatsApp (`9311921785`) within 7 days of delivery.
                  </p>
                  <p>
                    Items must be unused, unwashed, and have original tags intact.
                  </p>
                </>
              )}
              {topic === "privacy" && (
                <>
                  <p>
                    <strong>Your Details Stay Safe:</strong> Your name, mobile number, and delivery address are used strictly to deliver your parcel and share WhatsApp tracking updates.
                  </p>
                  <p>
                    We never sell or share customer data with third-party marketers. For questions, email `LordShivcollection@gmail.com`.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
