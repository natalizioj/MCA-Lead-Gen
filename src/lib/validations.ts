import { z } from "zod";
import { INDUSTRIES, CREDIT_BANDS } from "./industries";

const phoneRegex = /^[\d\s().+-]{10,20}$/;
const usStateRegex = /^[A-Z]{2}$/;
const zipRegex = /^\d{5}(-\d{4})?$/;
const einRegex = /^\d{2}-?\d{7}$/;

export const prequalifySchema = z.object({
  monthlyRevenue: z.coerce.number().int().min(0).max(10_000_000),
  yearsInBusiness: z.coerce.number().min(0).max(150),
  state: z.string().regex(usStateRegex, "Use 2-letter state code"),
  industry: z.enum(INDUSTRIES),
  creditBand: z.enum(CREDIT_BANDS).optional(),
  requestedAmount: z.coerce.number().int().min(1000).max(5_000_000)
});

export type PrequalifyInput = z.infer<typeof prequalifySchema>;

export const applicationSchema = z.object({
  // Business
  legalName: z.string().trim().min(2).max(120),
  dba: z.string().trim().max(120).optional().or(z.literal("")),
  ein: z.string().regex(einRegex, "EIN must be 9 digits").optional().or(z.literal("")),
  industry: z.enum(INDUSTRIES),
  entityType: z.string().max(40).optional(),
  yearsInBusiness: z.coerce.number().min(0).max(150),
  monthlyRevenue: z.coerce.number().int().min(0).max(10_000_000),
  state: z.string().regex(usStateRegex),
  zip: z.string().regex(zipRegex),
  website: z.string().url().optional().or(z.literal("")),

  // Owner
  firstName: z.string().trim().min(1).max(60),
  lastName: z.string().trim().min(1).max(60),
  ownerEmail: z.string().email().max(160),
  ownerPhone: z.string().regex(phoneRegex, "Enter a valid phone"),
  ownerCreditBand: z.enum(CREDIT_BANDS).optional(),
  ownershipPct: z.coerce.number().int().min(0).max(100).optional(),

  // Ask
  product: z.enum(["MCA", "TERM_LOAN", "LINE_OF_CREDIT", "EQUIPMENT", "SBA", "UNSURE"]).default("UNSURE"),
  requestedAmount: z.coerce.number().int().min(1000).max(5_000_000),
  useOfFunds: z.string().trim().max(500).optional(),

  // Consent (required — must be explicitly true)
  tcpaConsent: z.literal(true, {
    errorMap: () => ({ message: "You must agree to be contacted to apply" })
  }),
  esignConsent: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the E-Sign disclosure" })
  }),

  // Attribution (silently captured)
  utmSource: z.string().max(120).optional(),
  utmMedium: z.string().max(120).optional(),
  utmCampaign: z.string().max(120).optional(),
  utmTerm: z.string().max(120).optional(),
  utmContent: z.string().max(120).optional(),
  referrer: z.string().max(500).optional(),
  landingPath: z.string().max(500).optional()
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

// Honeypot — if filled, treat as bot and silently 200.
export const honeypotField = "company_website_hp";

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return digits;
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);
  return digits;
}

export function normalizeEin(raw: string): string {
  return raw.replace(/\D/g, "");
}
