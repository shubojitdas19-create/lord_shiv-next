"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STORE_INFO, getWhatsAppUrl } from "@/data/store";
import {
  getStoreSettings,
  submitStoreOrder,
  type StoreSettings,
} from "@/lib/api/client";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

type RazorpayInstance = {
  open: () => void;
  on: (
    event: string,
    callback: (res: { error?: { description?: string } }) => void
  ) => void;
};

interface RazorpayWindow extends Window {
  Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    const win = window as unknown as RazorpayWindow;
    if (win.Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.lordshivcollection.in";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");

  const [storeSettings, setStoreSettings] = useState<StoreSettings>({
    storeName: STORE_INFO.name,
    currency: "INR",
    isCodEnabled: true,
    paymentProvider: "none",
    flatShippingRate: 0,
  });

  const [payment, setPayment] = useState<"COD" | "ONLINE">("COD");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [confirmedSummary, setConfirmedSummary] = useState<string>("");

  const isRazorpayReady = storeSettings.paymentProvider === "razorpay";
  const codFee = payment === "COD" ? STORE_INFO.codCharge : 0;
  const totalPayable = subtotal + codFee;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    getStoreSettings().then((settings) => {
      setStoreSettings(settings);
      if (!settings.isCodEnabled && settings.paymentProvider === "razorpay") {
        setPayment("ONLINE");
      } else {
        setPayment("COD");
      }
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);

    if (items.length === 0) {
      setErrorMsg("Your bag is empty. Please add at least one product before placing an order.");
      return;
    }

    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit mobile / WhatsApp number.");
      return;
    }

    const cleanPin = pincode.replace(/\D/g, "");
    if (cleanPin.length !== 6) {
      setErrorMsg("Please enter a valid 6-digit delivery pincode.");
      return;
    }

    setIsSubmitting(true);

    try {
      const fullAddress = `${address.trim()}, ${city.trim()} - ${cleanPin}`;
      const res = await submitStoreOrder({
        customerName: name.trim(),
        customerEmail: email.trim() || `${cleanPhone}@lordshivcollection.in`,
        customerPhone: cleanPhone,
        shippingAddress: fullAddress,
        totalAmount: totalPayable,
        paymentMethod: payment,
        items: items.map((i) => ({
          productId: i.product.id,
          variantId: i.variantId,
          quantity: i.quantity,
          price: i.product.price,
        })),
      });

      if (!res?.success || !res?.orderNumber) {
        setErrorMsg(
          res?.error ||
            "Could not place order right now. Please try again or order on WhatsApp."
        );
        setIsSubmitting(false);
        return;
      }

      const itemLines = items
        .map(
          (i) =>
            `• ${i.product.name} (Size: ${i.size}) x${i.quantity} = ₹${
              i.product.price * i.quantity
            }\n  Link: ${SITE_URL}/product/${i.product.slug}`
        )
        .join("\n");

      const buildSummary = (paymentLabel: string) =>
        `New Order *${res.orderNumber}*\nCustomer: ${name.trim()}\nMobile: ${cleanPhone}\nAddress: ${fullAddress}\nPayment: ${paymentLabel}\n\nItems:\n${itemLines}\n\nSubtotal: ₹${subtotal}\nCOD Charges: ₹${codFee}\nTotal Payable: ₹${totalPayable}`;

      if (payment === "ONLINE" && res.razorpayOrderId && res.gatewayKeyId) {
        const loaded = await loadRazorpayScript();
        if (!loaded) {
          setErrorMsg(
            "Unable to load Razorpay payment window. Please check your internet or choose Cash on Delivery (COD)."
          );
          setIsSubmitting(false);
          return;
        }

        const win = window as unknown as RazorpayWindow;
        if (!win.Razorpay) {
          setErrorMsg("Payment gateway unavailable. Please use Cash on Delivery (COD).");
          setIsSubmitting(false);
          return;
        }

        const rzp = new win.Razorpay({
          key: res.gatewayKeyId,
          amount: Math.round(totalPayable * 100),
          currency: "INR",
          name: storeSettings.storeName || STORE_INFO.name,
          description: `Order ${res.orderNumber}`,
          order_id: res.razorpayOrderId,
          handler: () => {
            setConfirmedSummary(buildSummary("Paid Online (Razorpay)"));
            setConfirmedOrderId(res.orderNumber);
            clearCart();
            setIsSubmitting(false);
          },
          prefill: {
            name: name.trim(),
            email: email.trim() || undefined,
            contact: cleanPhone,
          },
          theme: { color: "#D97706" },
          modal: {
            ondismiss: () => {
              setIsSubmitting(false);
            },
          },
        });

        rzp.on("payment.failed", (resp) => {
          setErrorMsg(
            `Payment failed: ${resp.error?.description || "Please try again or choose COD."}`
          );
          setIsSubmitting(false);
        });
        rzp.open();
        return;
      }

      setConfirmedSummary(
        buildSummary(
          `Cash on Delivery (COD) (+₹${STORE_INFO.codCharge} COD charge)`
        )
      );
      setConfirmedOrderId(res.orderNumber);
      clearCart();
    } catch {
      setErrorMsg("Network error while submitting order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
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
              Order Confirmed
            </span>
            <h1 className="font-heading font-extrabold text-2xl text-slate-900">
              Thank You, {name}!
            </h1>
            <p className="text-sm text-slate-600">
              Your Order ID is{" "}
              <strong className="text-slate-900">{confirmedOrderId}</strong>. Our
              Dwarka Sector 1 team will dispatch your parcel shortly.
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

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="font-medium">{errorMsg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 className="font-heading font-bold text-lg text-slate-900">
              1. Delivery Details (No Login Needed)
            </h2>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  Email (Optional for receipt)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. priya@gmail.com"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                />
              </div>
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
                <label className="text-xs font-bold text-slate-700">
                  Pincode *
                </label>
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
                <label className="text-xs font-bold text-slate-700">
                  City &amp; State *
                </label>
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

            {storeSettings.isCodEnabled && (
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition ${
                  payment === "COD"
                    ? "border-emerald-600 bg-emerald-50/50"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={payment === "COD"}
                  onChange={() => setPayment("COD")}
                  className="mt-1 accent-emerald-600"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 font-bold text-sm text-slate-900">
                    <div className="flex items-center gap-2">
                      <Banknote className="w-4 h-4 text-emerald-600" />
                      <span>Cash on Delivery (COD)</span>
                    </div>
                    <span className="text-xs font-extrabold text-amber-700">
                      +₹{STORE_INFO.codCharge} COD
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Pay cash when your parcel arrives • ₹{STORE_INFO.codCharge} COD
                    handling charge applies.
                  </p>
                </div>
              </label>
            )}

            {isRazorpayReady && (
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition ${
                  payment === "ONLINE"
                    ? "border-amber-600 bg-amber-50/50"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={payment === "ONLINE"}
                  onChange={() => setPayment("ONLINE")}
                  className="mt-1 accent-amber-600"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 font-bold text-sm text-slate-900">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-amber-600" />
                      <span>Online Payment (Razorpay / UPI / Cards)</span>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-700">
                      ₹0 COD Fee
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Instant secure checkout via UPI, GPay, PhonePe, Paytm, or Cards.
                  </p>
                </div>
              </label>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || items.length === 0}
            className="w-full h-12 rounded-xl bg-slate-900 text-white text-sm font-extrabold shadow-md hover:bg-slate-800 active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Placing Order...</span>
              </>
            ) : (
              <span>
                {payment === "ONLINE" ? "Pay & Place Order" : "Confirm COD Order"} • ₹
                {totalPayable.toLocaleString("en-IN")}
              </span>
            )}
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
                to place an order.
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
                <span className="font-bold text-emerald-700">
                  {storeSettings.isCodEnabled ? "Yes" : "No"}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>COD Charges</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {codFee > 0 ? `₹${codFee}` : "₹0"}
                </span>
              </div>
              <div className="flex justify-between font-heading font-extrabold text-lg text-slate-900 pt-1 border-t border-slate-100">
                <span>Total Payable</span>
                <span className="tabular-nums">
                  ₹{totalPayable.toLocaleString("en-IN")}
                </span>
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
