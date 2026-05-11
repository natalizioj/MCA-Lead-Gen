import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false }
};

export default function ThankYou({
  searchParams
}: {
  searchParams: { id?: string; tier?: string };
}) {
  const tier = (searchParams.tier ?? "").toUpperCase();
  const qualified = tier === "GOLD" || tier === "SILVER" || tier === "BRONZE";

  return (
    <section className="container-tight max-w-2xl py-20 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-2xl text-white">✓</div>
      <h1 className="mt-6 text-3xl font-bold">Application received.</h1>

      {qualified ? (
        <p className="mt-4 text-lg text-slate-600">
          Good news — your business looks like a strong fit. A funding advisor will reach out within
          one business hour to walk you through your options.
        </p>
      ) : (
        <p className="mt-4 text-lg text-slate-600">
          Thanks for applying. We're reviewing your file and will be in touch within one business
          day with the best path forward.
        </p>
      )}

      <div className="mt-6 text-sm text-slate-500">
        Reference ID:{" "}
        <span className="font-mono text-slate-900">{searchParams.id ?? "—"}</span>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <a href={`tel:${brand.phone.replace(/\D/g, "")}`} className="btn-primary">
          Talk to us now: {brand.phone}
        </a>
        <Link href="/" className="text-sm font-semibold text-brand-500">← Back to home</Link>
      </div>
    </section>
  );
}
