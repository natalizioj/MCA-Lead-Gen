import type { Metadata } from "next";
import { ProductPage } from "@/components/ProductPage";

export const metadata: Metadata = {
  title: "Business Line of Credit",
  description:
    "A revolving business line of credit from $5,000 to $250,000. Draw what you need, pay interest only on what you use. Approval in hours."
};

export default function Page() {
  return (
    <ProductPage
      eyebrow="Line of Credit"
      title="Revolving capital, on demand."
      intro="A business line of credit gives you a pre-approved limit you can draw against any time. You only pay interest on what you use — perfect for managing cash flow gaps, surprise expenses, and bridge financing."
      range="$5,000 – $250,000"
      termRange="6 – 24 months per draw"
      speed="1 – 3 business days"
      bestFor={[
        "Smoothing payroll between AR cycles",
        "Seasonal businesses with predictable lulls",
        "Owners who want a safety net before they need it",
        "Buying inventory ahead of peak season"
      ]}
      qualifyBullets={[
        "1+ year in business",
        "$10,000+ in monthly revenue",
        "Personal FICO 625+",
        "Business bank account in good standing"
      ]}
      howItWorks={[
        { t: "Get pre-approved", b: "One application establishes your credit limit. Most decisions in under 24 hours." },
        { t: "Draw what you need", b: "Pull funds from your dashboard. Money in your bank account same- or next-day." },
        { t: "Pay it down, draw again", b: "Each repayment frees up your limit. Pay interest only on the balance you carry." }
      ]}
    />
  );
}
