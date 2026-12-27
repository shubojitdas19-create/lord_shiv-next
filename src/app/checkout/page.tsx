"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Banknote, CheckCircle2, Smartphone, ShieldCheck, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STORE_INFO, getWhatsAppUrl } from "@/data/store";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [payment, setPayment] = useState<"cod" | "upi">("cod");
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [confirmedSummary, setConfirmedSummary] = useState<string>("");

  const codFee = payment === "cod" ? STORE_INFO.codCharge : 0;
  const totalPayable = subtotal + codFee;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `LSC-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemLines =
      items.length > 0
        ? items
            .map(
              (i) =>
                `• ${i.product.name} (Size: ${i.size}) x${i.quantity} = ₹${
                  i.product.price * i.quantity
                }`
            )
            .join("\n")
        : "• Direct Store Order";

    const summary = `New Order *${orderId}*\nName: ${name}\nMobile: ${phone}\nAddress: ${address}, ${city} - ${pincode}\nPayment: ${
      payment === "cod"
        ? `Cash on Delivery (COD) (+₹${STORE_INFO.codCharge} COD charge)`
        : "UPI / Online"
    }\n\nItems:\n${itemLines}\nSubtotal: ₹${subtotal}\nCOD Charges: ₹${codFee}\nTotal Payable: ₹${totalPayable}`;

    setConfirmedSummary(summary);
    setConfirmedOrderId(orderId);
    clearCart();
  };

  if (confirmedOrderId) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-5 shadow-sm"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              Order Received
            </span>
            <h1 className="font-heading font-extrabold text-2xl text-slate-900">
              Thank You, {name}!
            </h1>
            <p className="text-sm text-slate-600">
              Your Order ID is <strong className="text-slate-900">{confirmedOrderId}</strong>. Our Dwarka Sector 1 team will dispatch your parcel shortly.
            </p>
          </div>

          <a
            href={getWhatsAppUrl(confirmedSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-12 rounded-xl bg-[#25D366] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm hover:bg-[#20bd5a] transition"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Send Order Copy on WhatsApp</span>
          </a>

          <Link
            href="/shop"
            className="inline-block text-sm font-bold text-amber-700 hover:underline pt-1"
          >
            Continue Shopping →
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-24">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Shop</span>
      </Link>

      <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mb-6">
        1-Page Fast Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 className="font-heading font-bold text-lg text-slate-900">
              1. Delivery Details (No Login Needed)
            </h2>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                10-Digit Mobile / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                House No., Street &amp; Landmark *
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House no., street/mohalla, nearby landmark"
                className="w-full p-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Pincode *</label>
                <input
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="110045"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">City &amp; State *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New Delhi"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h2 className="font-heading font-bold text-lg text-slate-900">
              2. Payment Method
            </h2>

            <label
              className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition ${
                payment === "cod"
                  ? "border-emerald-600 bg-emerald-50/50"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="payment"
                checked={payment === "cod"}
                onChange={() => setPayment("cod")}
                className="mt-1 accent-emerald-600"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 font-bold text-sm text-slate-900">
                  <div className="flex items-center gap-2">
                    <Banknote className="w-4 h-4 text-emerald-600" />
                    <span>Cash on Delivery (COD)</span>
                  </div>
                  <span className="text-xs font-extrabold text-amber-700">+₹{STORE_INFO.codCharge} COD</span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  COD Available • ₹{STORE_INFO.codCharge} COD charge applies when parcel arrives.
                </p>
              </div>
            </label>

            <label
              className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition ${
                payment === "upi"
                  ? "border-amber-600 bg-amber-50/50"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="payment"
                checked={payment === "upi"}
                onChange={() => setPayment("upi")}
                className="mt-1 accent-amber-600"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 font-bold text-sm text-slate-900">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-amber-600" />
                    <span>UPI / Online Payment</span>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-700">₹0 COD Fee</span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  GPay, PhonePe, Paytm — we&apos;ll send our verified store QR on WhatsApp.
                </p>
              </div>
            </label>
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-slate-900 text-white text-sm font-extrabold shadow-md hover:bg-slate-800 active:scale-[0.99] transition"
          >
            Confirm Order • ₹{totalPayable.toLocaleString("en-IN")}
          </button>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 sticky top-24">
            <h2 className="font-heading font-bold text-lg text-slate-900">
              Order Summary ({items.length})
            </h2>

            {items.length === 0 ? (
              <p className="text-xs text-slate-500">
                Your bag is empty.{" "}
                <Link href="/shop" className="text-amber-700 font-bold underline">
                  Add products
                </Link>{" "}
                or place a direct inquiry above.
              </p>
            ) : (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex items-center gap-3 text-xs"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-12 h-14 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-900 truncate">
                        {item.product.name}
                      </p>
                      <p className="text-slate-500">
                        Size: {item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold text-slate-900 tabular-nums">
                      ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-slate-200 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>COD Available</span>
                <span className="font-bold text-emerald-700">Yes</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>COD Charges</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {codFee > 0 ? `₹${codFee}` : "₹0 (UPI)"}
                </span>
              </div>
              <div className="flex justify-between font-heading font-extrabold text-lg text-slate-900 pt-1 border-t border-slate-100">
                <span>Total Payable</span>
                <span className="tabular-nums">₹{totalPayable.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Trusted Dwarka Sec-1 Store • Daily Dispatch Proof</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
