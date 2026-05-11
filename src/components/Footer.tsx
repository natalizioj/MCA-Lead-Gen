import Link from "next/link";
import { brand } from "@/lib/brand";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-slate-100 bg-slate-50">
      <div className="container-tight grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-lg font-bold text-brand-700">{brand.name}</div>
          <p className="mt-3 max-w-md text-sm text-slate-600">
            {brand.name} is a small-business financing marketplace. We are not a lender. Loan and
            advance offers are made by independent, vetted funders. Approval, terms, and rates depend
            on creditworthiness and business performance.
          </p>
          <p className="mt-3 text-sm text-slate-600">
            <a href={`tel:${brand.phone.replace(/\D/g, "")}`} className="font-semibold">{brand.phone}</a>
            <span className="mx-2 text-slate-300">·</span>
            <a href={`mailto:${brand.email}`} className="font-semibold">{brand.email}</a>
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-900">Products</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/products/merchant-cash-advance">Merchant Cash Advance</Link></li>
            <li><Link href="/products/term-loan">Short-Term Loan</Link></li>
            <li><Link href="/products/line-of-credit">Line of Credit</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-900">Company</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Use</Link></li>
            <li><Link href="/tcpa-consent">TCPA Consent</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6">
        <div className="container-tight text-xs leading-relaxed text-slate-500">
          <p>
            © {year} {brand.name}. All rights reserved. By submitting a request you authorize {brand.name}
            and its funding partners to contact you using the information provided, including by phone,
            text (SMS/MMS), and email, for marketing and servicing purposes. Standard message and data
            rates may apply. Consent is not a condition of any purchase. Text STOP to opt out.
          </p>
        </div>
      </div>
    </footer>
  );
}
