import type { Metadata } from "next";
import { ProductPage } from "@/components/ProductPage";

export const metadata: Metadata = {
  title: "Merchant Cash Advance",
  description:
    "Get a merchant cash advance from $5,000 to $500,000. Approval in hours, funding in 24. Based on revenue, not credit. Available to U.S. businesses with 6+ months in business."
};

export default function Page() {
  return (
    <ProductPage
      eyebrow="Merchant Cash Advance"
      title="Get advanced against your future sales."
      intro="A merchant cash advance is a lump-sum payment in exchange for a percentage of your future revenue. Approval is based on what your business actually does, not what's on your tax return."
      range="$5,000 – $500,000"
      termRange="3 – 18 months"
      speed="24 – 48 hours"
      bestFor={[
        "Businesses with strong daily revenue but inconsistent profits",
        "Owners with FICO under 650 who can't qualify for bank loans",
        "Operators who want flexible repayment tied to sales",
        "Industries banks shy away from (restaurants, salons, trucking)"
      ]}
      qualifyBullets={[
        "6+ months in business",
        "$10,000+ in monthly revenue",
        "U.S.-based for-profit business",
        "Business bank account in good standing"
      ]}
      howItWorks={[
        { t: "Apply online", b: "Tell us about your business and upload 3 months of bank statements." },
        { t: "Get matched", b: "Receive offers from our funder network within hours. Compare amounts, factor rates, and remittance schedules." },
        { t: "Get funded", b: "Sign electronically. Funds hit your account via ACH the next business day, often the same day for amounts under $100K." }
      ]}
    />
  );
}
