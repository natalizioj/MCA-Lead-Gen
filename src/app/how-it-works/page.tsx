import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works",
  description: "From application to funded in 24 hours. Here's exactly how our process works."
};

export default function Page() {
  const steps = [
    { n: "1", t: "Apply in 5 minutes", b: "Complete a quick online form: business details, monthly revenue, time in business, and how much you need. Soft credit pull only — no impact on your score." },
    { n: "2", t: "Upload bank statements", b: "Provide 3 months of business bank statements. We support secure upload, Plaid linking, or email." },
    { n: "3", t: "Get matched to funders", b: "Your profile is run against the buyboxes of 40+ vetted funders simultaneously. Multiple offers come back within hours." },
    { n: "4", t: "Compare your offers", b: "Side-by-side comparison: amount, term, factor or APR, payment, total cost. Your advisor walks you through it." },
    { n: "5", t: "Sign electronically", b: "Choose your offer and sign the agreement online. We never charge brokerage fees out of pocket." },
    { n: "6", t: "Funds in your account", b: "ACH transfer to your business bank account in 24 hours — usually faster for amounts under $100K." }
  ];
  return (
    <>
      <section className="bg-gradient-to-br from-brand-700 to-brand-500 text-white">
        <div className="container-tight py-16 md:py-20">
          <h1 className="text-4xl font-bold md:text-5xl">From application to funded in 24 hours.</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-50">
            Here's exactly what happens after you click Apply — and how we keep the process fast,
            transparent, and obligation-free.
          </p>
        </div>
      </section>

      <section className="container-tight py-16">
        <ol className="space-y-6">
          {steps.map((s) => (
            <li key={s.n} className="card flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white">{s.n}</div>
              <div>
                <h3 className="text-lg font-bold">{s.t}</h3>
                <p className="mt-1 text-slate-600">{s.b}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link href="/apply" className="btn-primary">Start My Application</Link>
        </div>
      </section>
    </>
  );
}
