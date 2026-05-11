import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "FAQ" };

const FAQ_GROUPS = [
  {
    title: "Getting Started",
    items: [
      { q: "Will applying hurt my credit?", a: "No. We use a soft credit pull to prequalify you. It does not affect your credit score. A hard pull only occurs if you accept an offer that requires one — and we'll always disclose that before it happens." },
      { q: "How long does the application take?", a: "About 5 minutes. You'll need basic business details, your monthly revenue, and 3 months of recent bank statements." },
      { q: "Do I need collateral?", a: "Most of our products are unsecured. Lines of credit and term loans may require a personal guaranty but not specific collateral. Equipment financing uses the equipment itself as collateral." }
    ]
  },
  {
    title: "Qualification",
    items: [
      { q: "What's the minimum credit score?", a: "Some funders accept FICO scores as low as 550. The higher your monthly revenue and time-in-business, the more flexible the credit requirement." },
      { q: "What's the minimum revenue?", a: "$10,000/month in business deposits. Some products require $15K – $25K." },
      { q: "Do I need to be in business for a long time?", a: "Six months is the minimum we work with. Most products require 1+ year for the best terms." },
      { q: "What industries do you fund?", a: "Restaurants, trucking, construction, retail, e-commerce, healthcare, professional services, and more. We do not fund cannabis, firearms, gambling, payday lending, adult, or non-profits at this time." }
    ]
  },
  {
    title: "Cost & Repayment",
    items: [
      { q: "Are there application fees?", a: "No. Applying is free. We never charge brokerage fees out of pocket — our compensation comes from the funder if you accept an offer." },
      { q: "What does an MCA cost?", a: "MCAs use a factor rate (typically 1.15 – 1.49), not an APR. You'll see the total payback amount, the holdback percentage, and the estimated daily/weekly remittance before you sign." },
      { q: "Can I pay it off early?", a: "Many of our offers include early-payoff discounts. We always disclose prepayment terms before you sign." },
      { q: "How are payments collected?", a: "Either daily/weekly ACH from your business bank account, or a fixed percentage of credit card sales (for split-funding MCAs)." }
    ]
  },
  {
    title: "Privacy & Security",
    items: [
      { q: "Who sees my information?", a: "Only the funder partners whose buybox you match. We never sell your data, and we don't share it with marketers." },
      { q: "How is my data protected?", a: "All submissions are encrypted in transit (TLS 1.3) and at rest. Bank statement uploads are tokenized and never stored in plaintext." },
      { q: "Can I delete my data?", a: "Yes. Email us via the Contact page and we'll honor your request consistent with applicable law (some records must be retained for compliance)." }
    ]
  }
];

export default function Page() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-700 to-brand-500 text-white">
        <div className="container-tight py-16">
          <h1 className="text-4xl font-bold">Frequently asked questions</h1>
          <p className="mt-3 max-w-xl text-brand-100">Can't find your answer? Call us or start your application — we'll walk you through it.</p>
        </div>
      </section>

      <section className="container-tight max-w-3xl py-16">
        {FAQ_GROUPS.map((g) => (
          <div key={g.title} className="mb-10">
            <h2 className="text-2xl font-bold">{g.title}</h2>
            <div className="mt-4 space-y-3">
              {g.items.map((item) => (
                <details key={item.q} className="card group">
                  <summary className="cursor-pointer list-none font-semibold text-slate-900 group-open:text-brand-500">{item.q}</summary>
                  <p className="mt-3 text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <div className="text-center">
          <Link href="/apply" className="btn-primary">Start My Application</Link>
        </div>
      </section>
    </>
  );
}
