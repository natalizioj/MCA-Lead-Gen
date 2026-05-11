import type { Metadata } from "next";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-700 to-brand-500 text-white">
        <div className="container-tight py-16">
          <h1 className="text-4xl font-bold">Contact us</h1>
          <p className="mt-3 text-brand-100">Existing applicants and partners can reach us directly below.</p>
        </div>
      </section>

      <section className="container-tight grid max-w-4xl gap-8 py-16 md:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-bold">Phone</h2>
          <p className="mt-1 text-sm text-slate-600">Monday – Friday, 9am – 7pm ET</p>
          <a href={`tel:${brand.phone.replace(/\D/g, "")}`} className="mt-4 block text-2xl font-bold text-brand-700">
            {brand.phone}
          </a>
        </div>
        <div className="card">
          <h2 className="text-lg font-bold">Email</h2>
          <p className="mt-1 text-sm text-slate-600">We reply within one business day.</p>
          <a href={`mailto:${brand.email}`} className="mt-4 block text-xl font-bold text-brand-700 break-all">
            {brand.email}
          </a>
        </div>
      </section>
    </>
  );
}
