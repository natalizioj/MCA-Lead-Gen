import Link from "next/link";
import { brand } from "@/lib/brand";

const NAV = [
  { href: "/products/merchant-cash-advance", label: "Cash Advance" },
  { href: "/products/term-loan", label: "Term Loan" },
  { href: "/products/line-of-credit", label: "Line of Credit" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/faq", label: "FAQ" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-tight flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-brand-700">
          <span className="inline-block h-7 w-7 rounded-md bg-brand-500" aria-hidden />
          {brand.name}
        </Link>
        <nav className="hidden gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-brand-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${brand.phone.replace(/\D/g, "")}`} className="hidden text-sm font-semibold text-slate-700 sm:block">
            {brand.phone}
          </a>
          <Link href="/apply" className="btn-primary px-4 py-2 text-sm">
            Get Funded
          </Link>
        </div>
      </div>
    </header>
  );
}
