import Link from "next/link";

export interface ProductPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  range: string;
  termRange: string;
  speed: string;
  bestFor: string[];
  howItWorks: { t: string; b: string }[];
  qualifyBullets: string[];
}

export function ProductPage(p: ProductPageProps) {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-700 to-brand-500 text-white">
        <div className="container-tight py-16 md:py-20">
          <div className="text-xs font-semibold uppercase tracking-wider text-brand-100">{p.eyebrow}</div>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-50">{p.intro}</p>
          <div className="mt-7">
            <Link href="/apply" className="btn-primary">See My Offers</Link>
          </div>
        </div>
      </section>

      <section className="container-tight grid gap-6 py-16 md:grid-cols-3">
        <Stat label="Funding amount" value={p.range} />
        <Stat label="Repayment terms" value={p.termRange} />
        <Stat label="Time to funding" value={p.speed} />
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-tight grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Best for</h2>
            <ul className="mt-4 space-y-2 text-slate-700">
              {p.bestFor.map((b) => (
                <li key={b} className="flex gap-2"><span className="text-accent-500">✓</span>{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">How to qualify</h2>
            <ul className="mt-4 space-y-2 text-slate-700">
              {p.qualifyBullets.map((b) => (
                <li key={b} className="flex gap-2"><span className="text-accent-500">✓</span>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-tight py-16">
        <h2 className="text-2xl font-bold text-center">How it works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {p.howItWorks.map((s, i) => (
            <div key={s.t} className="card">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">{i + 1}</div>
              <h3 className="mt-3 font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.b}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/apply" className="btn-primary">Start My Application</Link>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card text-center">
      <div className="text-sm font-semibold uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-2 text-2xl font-bold text-brand-700">{value}</div>
    </div>
  );
}
