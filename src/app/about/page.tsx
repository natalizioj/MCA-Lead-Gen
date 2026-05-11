import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-700 to-brand-500 text-white">
        <div className="container-tight py-16">
          <h1 className="text-4xl font-bold">Built for the businesses banks ignore.</h1>
        </div>
      </section>

      <section className="container-tight max-w-3xl py-16 text-slate-700">
        <p className="text-lg">
          {brand.name} exists because traditional bank lending was built for an economy that
          doesn't reflect how most small businesses actually operate. Restaurants, contractors,
          truckers, and e-commerce sellers have steady revenue and real assets — but uneven
          paperwork, thin credit, and seasonal swings.
        </p>
        <p className="mt-4 text-lg">
          We work with a vetted network of A-paper funders, premium alternative lenders, and direct
          MCA providers to surface the right offer for your business. One application. Multiple
          options. Funded in 24 hours.
        </p>
        <h2 className="mt-10 text-2xl font-bold text-slate-900">What we won't do</h2>
        <ul className="mt-4 space-y-2">
          <li>· Charge you an application fee.</li>
          <li>· Sell your information to marketing lists.</li>
          <li>· Submit your file to dozens of funders without telling you.</li>
          <li>· Push you into a product just because it pays a higher commission.</li>
        </ul>
        <div className="mt-10">
          <Link href="/apply" className="btn-primary">Start My Application</Link>
        </div>
      </section>
    </>
  );
}
