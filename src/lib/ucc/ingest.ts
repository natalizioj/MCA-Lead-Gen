import { prisma } from "@/lib/db";
import { isMcaSecuredParty } from "./sources";
import type { NormalizedFiling } from "./normalize";

export interface IngestResult {
  read: number;
  inserted: number;
  skipped: number;
  prospectsCreated: number;
  prospectsUpdated: number;
  errors: number;
}

// Upsert a UccFiling and aggregate it onto a Prospect keyed by (legalName, state).
// One prospect can have many filings → we maintain rolling intel:
//   - uccFilingCount        : total filings observed
//   - lastFundedAt          : max(filingDate)
//   - lastSecuredParty      : secured party from most recent filing
//   - stackedFunders        : array of distinct secured parties (stacking signal)
//   - estimatedRenewal      : lastFundedAt + 9 months
//   - prospectScore         : freshness * MCA-funder-bonus
export async function ingestFiling(f: NormalizedFiling): Promise<"inserted" | "skipped"> {
  const filing = await prisma.uccFiling.upsert({
    where: { rawHash: f.rawHash },
    update: {},
    create: {
      filingNumber: f.filingNumber,
      filingState: f.filingState,
      filingDate: f.filingDate,
      filingType: f.filingType ?? null,
      debtorName: f.debtorName,
      debtorDba: f.debtorDba ?? null,
      debtorAddress: f.debtorAddress ?? null,
      debtorCity: f.debtorCity ?? null,
      debtorState: f.debtorState ?? f.filingState,
      debtorZip: f.debtorZip ?? null,
      securedParty: f.securedParty,
      securedPartyAddr: f.securedPartyAddr ?? null,
      collateral: f.collateral ?? null,
      rawSource: f.rawSource,
      rawHash: f.rawHash
    },
    select: { id: true, createdAt: true, ingestedAt: true }
  });

  // If upsert returned an existing row (created_at < a few ms ago) skip prospect roll-up.
  const ageMs = Date.now() - filing.ingestedAt.getTime();
  if (ageMs > 5_000) return "skipped";

  const debtorState = f.debtorState ?? f.filingState;
  const existing = await prisma.prospect.findUnique({
    where: { legalName_state: { legalName: f.debtorName, state: debtorState } },
    include: { uccFilings: { select: { securedParty: true, filingDate: true } } }
  });

  const allSecuredParties = new Set<string>(
    (existing?.uccFilings ?? []).map((u) => u.securedParty)
  );
  allSecuredParties.add(f.securedParty);

  const allDates = [
    ...(existing?.uccFilings ?? []).map((u) => u.filingDate),
    f.filingDate
  ];
  const mostRecent = allDates.reduce((a, b) => (a > b ? a : b));
  const mostRecentSecuredParty =
    (existing?.uccFilings ?? []).find((u) => u.filingDate.getTime() === mostRecent.getTime())?.securedParty ??
    f.securedParty;

  const estimatedRenewal = new Date(mostRecent);
  estimatedRenewal.setMonth(estimatedRenewal.getMonth() + 9);

  const prospectScore = computeProspectScore(mostRecent, mostRecentSecuredParty, allSecuredParties.size);

  await prisma.prospect.upsert({
    where: { legalName_state: { legalName: f.debtorName, state: debtorState } },
    update: {
      addressLine1: f.debtorAddress ?? existing?.addressLine1 ?? null,
      city: f.debtorCity ?? existing?.city ?? null,
      zip: f.debtorZip ?? existing?.zip ?? null,
      lastFundedAt: mostRecent,
      lastSecuredParty: mostRecentSecuredParty,
      stackedFunders: Array.from(allSecuredParties),
      uccFilingCount: allSecuredParties.size,
      estimatedRenewal,
      prospectScore,
      uccFilings: { connect: { id: filing.id } }
    },
    create: {
      legalName: f.debtorName,
      addressLine1: f.debtorAddress ?? null,
      city: f.debtorCity ?? null,
      state: debtorState,
      zip: f.debtorZip ?? null,
      source: "UCC_OUTREACH",
      lastFundedAt: f.filingDate,
      lastSecuredParty: f.securedParty,
      stackedFunders: [f.securedParty],
      uccFilingCount: 1,
      estimatedRenewal,
      prospectScore,
      uccFilings: { connect: { id: filing.id } }
    }
  });

  return "inserted";
}

// Prospect score (0–100):
//   - Freshness curve peaks 6 – 12 months out (best renewal/refinance window).
//   - +20 bonus when the secured party is a known MCA / alt-finance funder.
//   - Stacking bonus capped to avoid noisy outliers.
export function computeProspectScore(
  lastFundedAt: Date,
  lastSecuredParty: string,
  filingCount: number
): number {
  const monthsAgo =
    (Date.now() - lastFundedAt.getTime()) / (1000 * 60 * 60 * 24 * 30.4375);

  let freshness = 0;
  if (monthsAgo < 3) freshness = 40;       // too fresh (just funded, won't move yet)
  else if (monthsAgo < 6) freshness = 65;
  else if (monthsAgo < 9) freshness = 85;  // sweet spot
  else if (monthsAgo < 14) freshness = 75;
  else if (monthsAgo < 24) freshness = 45;
  else freshness = 20;

  const mcaBonus = isMcaSecuredParty(lastSecuredParty) ? 20 : 0;
  const stackBonus = Math.min(10, Math.max(0, filingCount - 1) * 5);
  return Math.min(100, freshness + mcaBonus + stackBonus);
}
