import type { Metadata } from "next";
import Link from "next/link";
import { STORE_INFO } from "@/data/store";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Lord Shiv Collection (www.lordshivcollection.in). Learn how we protect your name, mobile number, delivery address, and payment data.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 pb-24">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
            Legal &amp; Trust
          </p>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Effective Date: December 2026 • {STORE_INFO.name} (www.lordshivcollection.in)
          </p>
        </div>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            1. Information We Collect
          </h2>
          <p>
            When you place an order, request a WhatsApp order, or contact {STORE_INFO.name}, we collect only the details required to fulfill your order: your Full Name, 10-digit Mobile / WhatsApp Number, Email Address (optional), and Delivery Address (House No., Street, City, State, and Pincode).
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>To confirm, pack, and dispatch your retail or wholesale orders across India.</li>
            <li>To send order confirmation, tracking details, and Cash on Delivery (COD) verification via WhatsApp or SMS.</li>
            <li>To process exchanges, refunds, or customer support requests.</li>
          </ul>
          <p className="font-semibold text-slate-900 pt-1">
            We never sell, rent, or trade your personal phone number or address to third-party marketers.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            3. Payment Security (Razorpay &amp; COD)
          </h2>
          <p>
            Online payments (UPI, Cards, NetBanking) are processed securely via PCI-DSS compliant payment gateways such as Razorpay. {STORE_INFO.name} does not store your credit/debit card numbers, CVV, or UPI PIN on our servers.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            4. Cookies &amp; Local Storage
          </h2>
          <p>
            We use browser local storage solely to remember items in your shopping bag and your name/phone for faster checkout. We do not use intrusive third-party ad-tracking cookies.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            5. Contact &amp; Grievance Officer
          </h2>
          <p>
            For privacy questions or data deletion requests, contact us at:
            <br />
            <strong>{STORE_INFO.name}</strong>
            <br />
            {STORE_INFO.address}
            <br />
            Email:{" "}
            <a href={`mailto:${STORE_INFO.email}`} className="text-amber-700 underline">
              {STORE_INFO.email}
            </a>{" "}
            | Phone: {STORE_INFO.phones.displayPrimary}
          </p>
        </section>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-bold text-amber-700">
          <Link href="/refund-policy" className="hover:underline">Refund &amp; Exchange Policy →</Link>
          <Link href="/shipping-policy" className="hover:underline">Shipping &amp; COD Policy →</Link>
          <Link href="/terms" className="hover:underline">Terms &amp; Conditions →</Link>
        </div>
      </div>
    </div>
  );
}
