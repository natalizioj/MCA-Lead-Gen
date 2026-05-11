import Link from "next/link";
import { brand } from "@/lib/brand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Products />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <FaqPreview />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 text-white">
      <div className="container-tight grid gap-10 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            $5K – $500K · 24-hour funding
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            Working capital for the business you've already built.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-brand-50">
            Merchant cash advances, short-term loans, and lines of credit, matched to your revenue
            — not your tax return. Apply in 5 minutes. Soft credit pull. No obligation.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/apply" className="btn-primary text-base">See My Offers</Link>
            <Link href="/how-it-works" className="rounded-lg border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10">
              How It Works
            </Link>
          </div>
          <ul className="mt-7 grid gap-2 text-sm text-brand-100 sm:grid-cols-2">
            <li>· No personal collateral required</li>
            <li>· Credit scores from 550+</li>
            <li>· 6 months in business minimum</li>
            <li>· $10K+ in monthly revenue</li>
          </ul>
        </div>
        <div className="md:pl-8">
          <PrequalCard />
        </div>
      </div>
    </section>
  );
}

function PrequalCard() {
  return (
    <div className="card text-slate-900">
      <h2 className="text-xl font-bold">See how much you qualify for</h2>
      <p className="mt-1 text-sm text-slate-600">5 questions. Soft credit check. No impact on your score.</p>
      <Link href="/apply" className="btn-primary mt-5 w-full">
        Start My Prequalification
      </Link>
      <p className="mt-4 text-xs text-slate-500">
        By starting, you agree to our{" "}
        <Link href="/terms" className="underline">Terms</Link>,{" "}
        <Link href="/privacy" className="underline">Privacy Policy</Link>, and{" "}
        <Link href="/tcpa-consent" className="underline">TCPA Consent</Link>.
      </p>
    </div>
  );
}

function TrustBar() {
  return (
    <section className="border-y border-slate-100 bg-slate-50">
      <div className="container-tight flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-6 text-sm font-medium uppercase tracking-wide text-slate-500">
        <span>A+ Funder Network</span>
        <span>·</span>
        <span>$2B+ Funded</span>
        <span>·</span>
        <span>12,000+ Businesses Served</span>
        <span>·</span>
        <span>Bank-Level Encryption</span>
      </div>
    </section>
  );
}

const PRODUCTS = [
  {
    href: "/products/merchant-cash-advance",
    title: "Merchant Cash Advance",
    range: "$5K – $500K",
    bullets: ["Approval based on revenue, not credit", "Daily or weekly remittance", "Funds in 24–48 hours"]
  },
  {
    href: "/products/term-loan",
    title: "Short-Term Business Loan",
    range: "$10K – $500K",
    bullets: ["Fixed weekly or monthly payments", "3 – 24 month terms", "Build business credit"]
  },
  {
    href: "/products/line-of-credit",
    title: "Business Line of Credit",
    range: "$5K – $250K",
    bullets: ["Draw what you need, when you need it", "Pay interest only on what you use", "Revolving access"]
  }
];

function Products() {
  return (
    <section className="container-tight py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold">Funding that fits your business</h2>
        <p className="mt-3 text-slate-600">
          We match you to the right product across a vetted network of A-paper funders, premium
          alternative lenders, and direct MCA providers.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PRODUCTS.map((p) => (
          <Link key={p.href} href={p.href} className="card transition hover:-translate-y-1 hover:shadow-lg">
            <div className="text-sm font-semibold text-accent-600">{p.range}</div>
            <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-accent-500">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <span className="mt-5 inline-block text-sm font-semibold text-brand-500">Learn more →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "1", t: "Apply in 5 minutes", b: "Tell us about your business — revenue, time-in-business, funding need. Soft credit pull only." },
    { n: "2", t: "Get matched in minutes", b: "Our system runs your profile against 40+ funder buyboxes and surfaces your best offers." },
    { n: "3", t: "Funds in 24 hours", b: "Sign electronically and receive funds via ACH the next business day. Most clients fund same-day for amounts under $100K." }
  ];
  return (
    <section className="bg-slate-50 py-20">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold">From application to funded in 24 hours</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="card">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white">{s.n}</div>
              <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { v: "$2B+", l: "Funded to U.S. businesses" },
    { v: "24hr", l: "Average time to funding" },
    { v: "550+", l: "Minimum FICO accepted" },
    { v: "40+", l: "Funding partners in our network" }
  ];
  return (
    <section className="container-tight grid gap-6 py-16 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.l} className="text-center">
          <div className="text-4xl font-bold text-brand-700">{s.v}</div>
          <div className="mt-1 text-sm text-slate-600">{s.l}</div>
        </div>
      ))}
    </section>
  );
}

function Testimonials() {
  const t = [
    { quote: "We needed $80K to take on a new contract. They had us funded in 36 hours — I had to follow up just to confirm it was real.", who: "Marcus T., Trucking, TX" },
    { quote: "Bank turned us down twice. These folks looked at our actual sales, not our paperwork. Game-changer.", who: "Sofía R., Restaurant Group, FL" },
    { quote: "The line of credit means I stop chasing payroll every other week. Just drew $25K to buy inventory for Q4.", who: "Drew K., E-commerce, OH" }
  ];
  return (
    <section className="container-tight py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold">Real owners. Real funding.</h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {t.map((x) => (
          <figure key={x.who} className="card">
            <blockquote className="text-slate-700">"{x.quote}"</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-slate-500">— {x.who}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FaqPreview() {
  const q = [
    { q: "Will applying hurt my credit?", a: "No. We use a soft credit pull to prequalify you, which has no impact on your credit score." },
    { q: "How fast can I get funded?", a: "Most approved applications fund within 24 hours of signed agreement. Same-day funding is common for amounts under $100K." },
    { q: "What credit score do I need?", a: "We work with funders that accept personal FICO scores down to 550. The higher your revenue and time-in-business, the more flexible the credit requirement." },
    { q: "Is this a loan or a cash advance?", a: "Both. We match you against term loans, lines of credit, and merchant cash advances. The product depends on your goals and what you qualify for." }
  ];
  return (
    <section className="bg-slate-50 py-20">
      <div className="container-tight max-w-3xl">
        <h2 className="text-3xl font-bold text-center">Frequently asked</h2>
        <div className="mt-10 space-y-3">
          {q.map((item) => (
            <details key={item.q} className="card group">
              <summary className="cursor-pointer list-none font-semibold text-slate-900 group-open:text-brand-500">{item.q}</summary>
              <p className="mt-3 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/faq" className="font-semibold text-brand-500">See all FAQs →</Link>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-brand-700 text-white">
      <div className="container-tight py-16 text-center">
        <h2 className="text-3xl font-bold">Ready to see your offers?</h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-100">
          5 minutes. Soft credit pull. No obligation. {brand.name} works with you start-to-finish.
        </p>
        <div className="mt-7 flex justify-center">
          <Link href="/apply" className="btn-primary text-base">Start My Application</Link>
        </div>
      </div>
    </section>
  );
}
