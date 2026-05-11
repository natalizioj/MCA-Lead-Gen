import type { Metadata } from "next";
import { Suspense } from "react";
import { ApplyForm } from "@/components/ApplyForm";

export const metadata: Metadata = {
  title: "Apply for Funding",
  description: "5-minute application. Soft credit pull. No impact on your credit score. See your offers within hours.",
  robots: { index: true, follow: true }
};

export default function ApplyPage() {
  return (
    <section className="bg-slate-50 py-12 md:py-16">
      <div className="container-tight grid max-w-5xl gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold">Apply for funding</h1>
          <p className="mt-2 text-slate-600">5 minutes · Soft credit pull · No impact on your score</p>
          <div className="mt-6">
            <Suspense fallback={<div className="card">Loading…</div>}>
              <ApplyForm />
            </Suspense>
          </div>
        </div>
        <aside className="space-y-4">
          <div className="card">
            <h2 className="text-lg font-bold">What happens next?</h2>
            <ol className="mt-3 space-y-3 text-sm text-slate-600">
              <li><span className="font-semibold text-slate-900">1.</span> We check your eligibility against 40+ funder buyboxes.</li>
              <li><span className="font-semibold text-slate-900">2.</span> A funding advisor calls to confirm details and request statements.</li>
              <li><span className="font-semibold text-slate-900">3.</span> You compare offers and choose. Funds in 24 hours.</li>
            </ol>
          </div>
          <div className="card">
            <h2 className="text-lg font-bold">Bank-level security</h2>
            <p className="mt-2 text-sm text-slate-600">
              All submissions are encrypted in transit (TLS 1.3). Bank statements are tokenized and never stored in plaintext.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
