import { RESTRICTED_INDUSTRIES } from "./industries";

export interface ScoreInput {
  monthlyRevenue: number;
  yearsInBusiness: number;
  creditBand?: string;
  industry: string;
  state: string;
  requestedAmount: number;
}

export interface ScoreResult {
  score: number;       // 0–100
  tier: "GOLD" | "SILVER" | "BRONZE" | "UNQUALIFIED";
  declineReason?: string;
  buybox: boolean;     // matches the typical MCA buybox
}

// Buybox mirrors the published criteria of OnDeck / Forward / Credibly:
//   monthly revenue ≥ $10K, TIB ≥ 6 mo, US-based, not restricted industry,
//   not in a regulated/restricted lending state.
const RESTRICTED_STATES = new Set<string>(["NV", "ND", "SD", "VT"]); // tighten per your funders
const MIN_MONTHLY_REVENUE = 10_000;
const MIN_TIB_YEARS = 0.5;

export function scoreLead(input: ScoreInput): ScoreResult {
  if (RESTRICTED_INDUSTRIES.has(input.industry)) {
    return { score: 0, tier: "UNQUALIFIED", buybox: false, declineReason: "Restricted industry" };
  }
  if (RESTRICTED_STATES.has(input.state.toUpperCase())) {
    return { score: 0, tier: "UNQUALIFIED", buybox: false, declineReason: "State not currently serviced" };
  }
  if (input.monthlyRevenue < MIN_MONTHLY_REVENUE) {
    return { score: 0, tier: "UNQUALIFIED", buybox: false, declineReason: "Monthly revenue below minimum" };
  }
  if (input.yearsInBusiness < MIN_TIB_YEARS) {
    return { score: 0, tier: "UNQUALIFIED", buybox: false, declineReason: "Time in business below minimum" };
  }

  let score = 0;

  // Revenue (40 pts)
  if (input.monthlyRevenue >= 250_000) score += 40;
  else if (input.monthlyRevenue >= 100_000) score += 32;
  else if (input.monthlyRevenue >= 50_000) score += 24;
  else if (input.monthlyRevenue >= 25_000) score += 16;
  else score += 8;

  // Time in business (20 pts)
  if (input.yearsInBusiness >= 5) score += 20;
  else if (input.yearsInBusiness >= 2) score += 14;
  else if (input.yearsInBusiness >= 1) score += 8;
  else score += 4;

  // Credit (20 pts)
  switch (input.creditBand) {
    case "750+": score += 20; break;
    case "700 – 749": score += 17; break;
    case "650 – 699": score += 13; break;
    case "600 – 649": score += 9; break;
    case "551 – 599": score += 5; break;
    case "550 or below": score += 2; break;
    default: score += 8;
  }

  // Ask vs. revenue sanity (20 pts) — penalize asks > 1.5x monthly revenue
  const askMultiple = input.requestedAmount / Math.max(input.monthlyRevenue, 1);
  if (askMultiple <= 0.5) score += 20;
  else if (askMultiple <= 1) score += 16;
  else if (askMultiple <= 1.5) score += 10;
  else if (askMultiple <= 2.5) score += 4;
  // else 0

  let tier: ScoreResult["tier"];
  if (score >= 75) tier = "GOLD";
  else if (score >= 55) tier = "SILVER";
  else if (score >= 35) tier = "BRONZE";
  else tier = "UNQUALIFIED";

  return { score, tier, buybox: true };
}
