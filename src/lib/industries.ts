// Industry list mirrors what OnDeck / Forward / Credibly underwrite for in
// MCA + short-term term loans. RESTRICTED entries are common decline reasons —
// surfaced so the apply form can warn early instead of capturing junk leads.

export const INDUSTRIES = [
  "Restaurant / Food Service",
  "Retail",
  "E-commerce",
  "Auto Repair / Body Shop",
  "Construction / Contractor",
  "Trucking / Freight",
  "Healthcare / Medical",
  "Dental",
  "Beauty / Salon / Spa",
  "Professional Services",
  "Manufacturing",
  "Wholesale / Distribution",
  "Real Estate Services",
  "Education / Childcare",
  "Hospitality / Hotel",
  "Cleaning Services",
  "Landscaping",
  "Fitness / Gym",
  "Other"
] as const;

export type Industry = (typeof INDUSTRIES)[number];

// Industries most lenders restrict or decline outright.
export const RESTRICTED_INDUSTRIES = new Set<string>([
  "Adult Entertainment",
  "Cannabis / CBD",
  "Firearms / Ammunition",
  "Gambling / Casinos",
  "Cryptocurrency",
  "Payday Lending",
  "Money Services / Check Cashing",
  "Auto Dealership (Used)",
  "Travel Agency",
  "Non-Profit"
]);

export const CREDIT_BANDS = [
  "550 or below",
  "551 – 599",
  "600 – 649",
  "650 – 699",
  "700 – 749",
  "750+",
  "Not sure"
] as const;

export type CreditBand = (typeof CREDIT_BANDS)[number];
