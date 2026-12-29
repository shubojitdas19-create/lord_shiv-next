import type { Metadata } from "next";
import Link from "next/link";
import { STORE_INFO } from "@/data/store";

export const metadata: Metadata = {
  title: "Shipping & Cash on Delivery (COD) Policy",
  description:
    "Pan-India shipping timelines, daily dispatch from Dwarka Sector 1 New Delhi, and Cash on Delivery (COD) charges at Lord Shiv Collection.",
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 pb-24">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
            Delivery Info
          </p>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
            Shipping &amp; COD Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Pan-India Delivery from {STORE_INFO.shortAddress}
          </p>
        </div>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            1. Dispatch Timelines
          </h2>
          <p>
            All confirmed retail orders are packed with care and dispatched within <strong>24–48 business hours</strong> from our Dwarka Sector 1, New Delhi store. Orders placed on Sundays or national holidays are dispatched the next working day.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            2. Estimated Delivery Time
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Delhi NCR:</strong> 1–3 business days</li>
            <li><strong>Metro Cities:</strong> 3–5 business days</li>
            <li><strong>Rest of India:</strong> 5–7 business days via trusted courier partners</li>
          </ul>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            3. Shipping &amp; Cash on Delivery (COD) Charges
          </h2>
          <p>
            We offer <strong>Free Standard Shipping</strong> on prepaid orders across India. For <strong>Cash on Delivery (COD)</strong> orders, a flat courier COD handling fee of <strong>₹{STORE_INFO.codCharge}</strong> applies per order.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            4. Order Tracking
          </h2>
          <p>
            Once dispatched, your tracking link / AWB number is shared directly on your WhatsApp number ({STORE_INFO.phones.displayPrimary} support).
          </p>
        </section>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-bold text-amber-700">
          <Link href="/refund-policy" className="hover:underline">Refund &amp; Exchange Policy →</Link>
          <Link href="/privacy-policy" className="hover:underline">Privacy Policy →</Link>
          <Link href="/terms" className="hover:underline">Terms &amp; Conditions →</Link>
        </div>
      </div>
    </div>
  );
}
