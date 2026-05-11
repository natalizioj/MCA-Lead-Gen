import type { Metadata } from "next";
import { ProductPage } from "@/components/ProductPage";

export const metadata: Metadata = {
  title: "Short-Term Business Loan",
  description:
    "Short-term business loans from $10,000 to $500,000 with fixed weekly or monthly payments. Terms 3 – 24 months. Approval in hours, funding in 24."
};

export default function Page() {
  return (
    <ProductPage
      eyebrow="Short-Term Loan"
      title="Predictable financing for a defined need."
      intro="A short-term business loan delivers a lump sum with fixed weekly or monthly payments over a defined term. The cleanest option when you know the exact amount and ROI of what you're funding."
      range="$10,000 – $500,000"
      termRange="3 – 24 months"
      speed="24 – 72 hours"
      bestFor={[
        "Inventory buys, equipment, build-outs, hiring",
        "Owners with FICO 600+ and steady revenue",
        "Businesses that prefer fixed payments over revenue share",
        "Anyone consolidating higher-cost advances"
      ]}
      qualifyBullets={[
        "1+ year in business",
        "$15,000+ in monthly revenue",
        "Personal FICO 600+ for best rates",
        "Business bank account in good standing"
      ]}
      howItWorks={[
        { t: "Apply online", b: "Share the basics about your business and the amount you need." },
        { t: "Compare offers", b: "We'll surface offers across our partner lenders with side-by-side payment, term, and total-cost comparison." },
        { t: "Choose and fund", b: "Sign, fund, and start. No prepayment penalties on most products." }
      ]}
    />
  );
}
