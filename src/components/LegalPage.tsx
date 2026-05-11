export function LegalPage({
  title,
  effectiveDate,
  children
}: {
  title: string;
  effectiveDate: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="bg-slate-50">
        <div className="container-tight py-12">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">Effective {effectiveDate}</p>
        </div>
      </section>
      <article className="container-tight max-w-3xl py-12 prose prose-slate">
        <div className="space-y-4 text-slate-700 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900">
          {children}
        </div>
        <div className="mt-12 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          This document is provided as a starting template. Have it reviewed and tailored by
          counsel licensed in your operating jurisdiction before going live.
        </div>
      </article>
    </>
  );
}
