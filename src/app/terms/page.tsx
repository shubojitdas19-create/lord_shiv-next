import type { Metadata } from "next";
import Link from "next/link";
import { STORE_INFO } from "@/data/store";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing purchases, wholesale inquiries, COD orders, and website usage on Lord Shiv Collection (www.lordshivcollection.in).",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 pb-24">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
            Legal
          </p>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Effective Date: December 2026 • {STORE_INFO.name}
          </p>
        </div>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            1. General
          </h2>
          <p>
            By accessing or placing an order on <strong>www.lordshivcollection.in</strong> or via our official WhatsApp numbers ({STORE_INFO.phones.displayPrimary} / {STORE_INFO.phones.displaySecondary}), you agree to these Terms &amp; Conditions.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            2. Product Descriptions, Colors &amp; Pricing
          </h2>
          <p>
            All prices are listed in Indian Rupees (₹ / INR). Minor color variations may occur due to mobile screen brightness and store lighting during Live Sale shoots. We reserve the right to update prices, Live Sale offers, and stock availability without prior notice.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            3. Order Confirmation &amp; COD Policy
          </h2>
          <p>
            Orders placed via Cash on Delivery (COD) may require quick phone/WhatsApp confirmation before dispatch. Repeated refusal of COD parcels without valid reason may result in COD being disabled for future orders from that number.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            4. Governing Law &amp; Jurisdiction
          </h2>
          <p>
            All transactions and disputes are governed by the laws of India and subject to the exclusive jurisdiction of the courts in <strong>New Delhi</strong>.
          </p>
        </section>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-bold text-amber-700">
          <Link href="/privacy-policy" className="hover:underline">Privacy Policy →</Link>
          <Link href="/refund-policy" className="hover:underline">Refund &amp; Exchange Policy →</Link>
          <Link href="/shipping-policy" className="hover:underline">Shipping &amp; COD Policy →</Link>
        </div>
      </div>
    </div>
  );
}
