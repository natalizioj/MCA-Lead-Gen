import { prisma } from "@/lib/db";
import { cookies, headers } from "next/headers";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

function authorize(): boolean {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  const h = headers();
  const bearer = h.get("authorization")?.replace(/^Bearer\s+/i, "");
  const cookieToken = cookies().get("admin_token")?.value;
  const queryToken = h.get("x-admin-token");
  const provided = bearer ?? cookieToken ?? queryToken;
  return Boolean(provided && provided === expected);
}

export default async function AdminPage({ searchParams }: { searchParams: { token?: string } }) {
  // Allow ?token= as a one-time entry point that sets a cookie. (For real prod,
  // wire this to a proper auth provider; this is a scaffold.)
  const tokenFromQuery = searchParams.token;
  const expected = process.env.ADMIN_TOKEN;

  const ok = authorize() || (expected !== undefined && tokenFromQuery === expected);
  if (!ok) {
    return (
      <section className="container-tight max-w-md py-20">
        <h1 className="text-2xl font-bold">Admin</h1>
        <p className="mt-2 text-sm text-slate-600">
          This page is gated by <code>ADMIN_TOKEN</code>. Append <code>?token=YOUR_TOKEN</code> to
          the URL or send it as a <code>Bearer</code> header.
        </p>
      </section>
    );
  }

  const [apps, prospects, stats] = await Promise.all([
    prisma.application.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        createdAt: true,
        legalName: true,
        state: true,
        industry: true,
        monthlyRevenue: true,
        requestedAmount: true,
        leadScore: true,
        scoreTier: true,
        status: true,
        ownerPhone: true,
        ownerEmail: true
      }
    }),
    prisma.prospect.findMany({
      orderBy: [{ prospectScore: "desc" }, { lastFundedAt: "desc" }],
      take: 50,
      where: { prospectScore: { gte: 60 } },
      select: {
        id: true,
        legalName: true,
        state: true,
        lastFundedAt: true,
        lastSecuredParty: true,
        uccFilingCount: true,
        prospectScore: true,
        estimatedRenewal: true
      }
    }),
    prisma.application.groupBy({
      by: ["scoreTier"],
      _count: { _all: true }
    })
  ]);

  return (
    <section className="container-tight max-w-6xl py-12">
      <h1 className="text-3xl font-bold">Lead dashboard</h1>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.scoreTier ?? "none"} className="card">
            <div className="text-sm text-slate-500">{s.scoreTier ?? "UNSCORED"}</div>
            <div className="mt-1 text-2xl font-bold">{s._count._all}</div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold">Recent applications</h2>
      <div className="mt-4 overflow-x-auto rounded-lg ring-1 ring-slate-100">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-3 py-2">When</th>
              <th className="px-3 py-2">Business</th>
              <th className="px-3 py-2">State / Industry</th>
              <th className="px-3 py-2">Revenue</th>
              <th className="px-3 py-2">Ask</th>
              <th className="px-3 py-2">Score</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Contact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {apps.map((a) => (
              <tr key={a.id}>
                <td className="px-3 py-2 whitespace-nowrap text-slate-500">{a.createdAt.toLocaleString()}</td>
                <td className="px-3 py-2 font-medium">{a.legalName}</td>
                <td className="px-3 py-2">{a.state} · {a.industry}</td>
                <td className="px-3 py-2">${a.monthlyRevenue.toLocaleString()}</td>
                <td className="px-3 py-2">${a.requestedAmount.toLocaleString()}</td>
                <td className="px-3 py-2"><span className="rounded bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">{a.scoreTier ?? "—"}</span> {a.leadScore}</td>
                <td className="px-3 py-2">{a.status}</td>
                <td className="px-3 py-2 text-xs">{a.ownerPhone}<br />{a.ownerEmail}</td>
              </tr>
            ))}
            {apps.length === 0 && (
              <tr><td colSpan={8} className="px-3 py-6 text-center text-slate-400">No applications yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-xl font-bold">High-priority UCC prospects</h2>
      <p className="mt-1 text-sm text-slate-600">Score ≥ 60. Sorted by score, then most-recent filing.</p>
      <div className="mt-4 overflow-x-auto rounded-lg ring-1 ring-slate-100">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-3 py-2">Business</th>
              <th className="px-3 py-2">State</th>
              <th className="px-3 py-2">Last funded</th>
              <th className="px-3 py-2">Last secured party</th>
              <th className="px-3 py-2"># filings</th>
              <th className="px-3 py-2">Renewal est.</th>
              <th className="px-3 py-2">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {prospects.map((p) => (
              <tr key={p.id}>
                <td className="px-3 py-2 font-medium">{p.legalName}</td>
                <td className="px-3 py-2">{p.state}</td>
                <td className="px-3 py-2">{p.lastFundedAt?.toLocaleDateString() ?? "—"}</td>
                <td className="px-3 py-2">{p.lastSecuredParty ?? "—"}</td>
                <td className="px-3 py-2">{p.uccFilingCount}</td>
                <td className="px-3 py-2">{p.estimatedRenewal?.toLocaleDateString() ?? "—"}</td>
                <td className="px-3 py-2 font-semibold">{p.prospectScore}</td>
              </tr>
            ))}
            {prospects.length === 0 && (
              <tr><td colSpan={7} className="px-3 py-6 text-center text-slate-400">No prospects yet. Run <code>pnpm ingest:ucc</code>.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-10 text-xs text-slate-400"><Link href="/">← Back to site</Link></p>
    </section>
  );
}
