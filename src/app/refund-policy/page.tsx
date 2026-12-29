import type { Metadata } from "next";
import Link from "next/link";
import { STORE_INFO } from "@/data/store";

export const metadata: Metadata = {
  title: "Return, Exchange & Refund Policy",
  description:
    "7-Day Return, Size Exchange & Refund Policy for Lord Shiv Collection. Clear guidelines for damaged items, unboxing video proof, and COD/UPI refunds.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 pb-24">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
            Customer Care
          </p>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
            Return, Exchange &amp; Refund Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Effective Date: December 2026 • {STORE_INFO.name}
          </p>
        </div>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            1. 7-Day Easy Size Exchange &amp; Return
          </h2>
          <p>
            We want you to love what you wear. You may request a size exchange or return within <strong>7 days of delivery</strong> if the item is unused, unwashed, unworn, and has all original tags and packaging intact.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            2. Mandatory 360° Unboxing Video for Damaged / Wrong Items
          </h2>
          <p>
            To protect both our customers and our store against transit issues, a <strong>continuous, unedited 360° parcel opening (unboxing) video</strong> starting from showing the sealed shipping label is mandatory for any claim of missing items, wrong product, or manufacturing defect.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            3. Refund Process &amp; Timelines
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Prepaid / Razorpay Orders:</strong> Approved refunds are credited back to your original payment method (UPI/Card/Bank) within <strong>5–7 business days</strong>.
            </li>
            <li>
              <strong>Cash on Delivery (COD) Orders:</strong> Refunds for approved COD returns are transferred via UPI or Bank Transfer within 3–5 business days after the returned parcel passes quality check. Note: The ₹{STORE_INFO.codCharge} COD handling charge is non-refundable unless the item received was defective or incorrect.
            </li>
          </ul>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            4. Non-Returnable Items
          </h2>
          <p>
            Items purchased under final clearance / Live Sale flash deals (marked non-returnable), altered garments, or items returned without tags or with stains/perfume cannot be exchanged or refunded.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            5. How to Request an Exchange or Refund
          </h2>
          <p>
            Send your Order ID and unboxing video on WhatsApp at{" "}
            <strong>{STORE_INFO.phones.displayPrimary}</strong> or email{" "}
            <a href={`mailto:${STORE_INFO.email}`} className="text-amber-700 underline">
              {STORE_INFO.email}
            </a>{" "}
            between {STORE_INFO.hours}.
          </p>
        </section>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-bold text-amber-700">
          <Link href="/shipping-policy" className="hover:underline">Shipping &amp; COD Policy →</Link>
          <Link href="/privacy-policy" className="hover:underline">Privacy Policy →</Link>
          <Link href="/terms" className="hover:underline">Terms &amp; Conditions →</Link>
        </div>
      </div>
    </div>
  );
}
