import { createHash } from "node:crypto";
import type { UccSource } from "./sources";

export interface NormalizedFiling {
  filingNumber: string;
  filingState: string;
  filingDate: Date;
  filingType?: string;
  debtorName: string;
  debtorDba?: string;
  debtorAddress?: string;
  debtorCity?: string;
  debtorState?: string;
  debtorZip?: string;
  securedParty: string;
  securedPartyAddr?: string;
  collateral?: string;
  rawSource: string;
  rawHash: string;
}

// Pick the first column from `candidates` that exists on the row.
function pick(row: Record<string, string>, candidates: string[] | undefined): string | undefined {
  if (!candidates) return undefined;
  for (const c of candidates) {
    const v = row[c] ?? row[c.toUpperCase()] ?? row[c.toLowerCase()];
    if (v != null && String(v).trim() !== "") return String(v).trim();
  }
  return undefined;
}

function parseDate(raw: string | undefined): Date | null {
  if (!raw) return null;
  const t = Date.parse(raw);
  if (!Number.isNaN(t)) return new Date(t);
  // Try MM/DD/YYYY explicitly.
  const m = raw.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{2,4})$/);
  if (m) {
    const [, mm, dd, yyyy] = m;
    const yr = yyyy.length === 2 ? 2000 + Number(yyyy) : Number(yyyy);
    return new Date(yr, Number(mm) - 1, Number(dd));
  }
  return null;
}

function hashRow(filingState: string, filingNumber: string, debtorName: string, securedParty: string): string {
  return createHash("sha256")
    .update([filingState, filingNumber, debtorName, securedParty].join("|").toUpperCase())
    .digest("hex");
}

export function normalizeRow(
  row: Record<string, string>,
  source: UccSource,
  rawSource: string
): NormalizedFiling | null {
  const filingNumber = pick(row, source.fieldMap.filingNumber);
  const debtorName = pick(row, source.fieldMap.debtorName);
  const securedParty = pick(row, source.fieldMap.securedParty);
  const filingDateRaw = pick(row, source.fieldMap.filingDate);
  const filingDate = parseDate(filingDateRaw);

  if (!filingNumber || !debtorName || !securedParty || !filingDate) return null;

  return {
    filingNumber,
    filingState: source.state,
    filingDate,
    filingType: pick(row, source.fieldMap.filingType),
    debtorName,
    debtorDba: pick(row, source.fieldMap.debtorDba),
    debtorAddress: pick(row, source.fieldMap.debtorAddress),
    debtorCity: pick(row, source.fieldMap.debtorCity),
    debtorState: pick(row, source.fieldMap.debtorState),
    debtorZip: pick(row, source.fieldMap.debtorZip),
    securedParty,
    securedPartyAddr: pick(row, source.fieldMap.securedPartyAddress),
    collateral: pick(row, source.fieldMap.collateral),
    rawSource,
    rawHash: hashRow(source.state, filingNumber, debtorName, securedParty)
  };
}
