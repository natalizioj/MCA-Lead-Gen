import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  applicationSchema,
  honeypotField,
  normalizeEin,
  normalizePhone
} from "@/lib/validations";
import { scoreLead } from "@/lib/scoring";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Naive in-memory rate limit. Replace with Upstash/Vercel KV in production.
const HITS = new Map<string, { n: number; resetAt: number }>();
const RATE_LIMIT = 8;
const WINDOW_MS = 60_000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const cur = HITS.get(ip);
  if (!cur || cur.resetAt < now) {
    HITS.set(ip, { n: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  cur.n += 1;
  return cur.n > RATE_LIMIT;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const obj = (body ?? {}) as Record<string, unknown>;

  // Honeypot: silently 200 if bots fill the hidden field.
  if (typeof obj[honeypotField] === "string" && obj[honeypotField]) {
    return NextResponse.json({ ok: true, id: "honeypot" });
  }

  const parsed = applicationSchema.safeParse(obj);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { error: first ? `${first.path.join(".")}: ${first.message}` : "Validation error" },
      { status: 400 }
    );
  }
  const input = parsed.data;

  const phone = normalizePhone(input.ownerPhone);
  const ein = input.ein ? normalizeEin(input.ein) : null;

  const score = scoreLead({
    monthlyRevenue: input.monthlyRevenue,
    yearsInBusiness: input.yearsInBusiness,
    creditBand: input.ownerCreditBand,
    industry: input.industry,
    state: input.state,
    requestedAmount: input.requestedAmount
  });

  // Dedupe: same phone OR email applied in the last 24h?
  const recent = await prisma.application.findFirst({
    where: {
      createdAt: { gt: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      OR: [{ ownerPhone: phone }, { ownerEmail: input.ownerEmail.toLowerCase() }]
    },
    orderBy: { createdAt: "desc" }
  });
  if (recent) {
    return NextResponse.json({
      ok: true,
      id: recent.id,
      tier: recent.scoreTier,
      duplicate: true
    });
  }

  const consentText = typeof obj.tcpaText === "string" ? obj.tcpaText : "";
  const esignText = typeof obj.esignText === "string" ? obj.esignText : "";
  const consentVersion = typeof obj.consentVersion === "string" ? obj.consentVersion : "v1.0";
  const userAgent = req.headers.get("user-agent") ?? null;

  // Try to link to a known prospect (UCC etc.) by legal name + state.
  const matchedProspect = await prisma.prospect.findFirst({
    where: {
      legalName: { equals: input.legalName, mode: "insensitive" },
      state: input.state
    },
    select: { id: true }
  });

  const created = await prisma.application.create({
    data: {
      legalName: input.legalName,
      dba: input.dba || null,
      ein,
      industry: input.industry,
      entityType: input.entityType || null,
      yearsInBusiness: input.yearsInBusiness,
      monthlyRevenue: input.monthlyRevenue,
      state: input.state,
      zip: input.zip,
      website: input.website || null,
      firstName: input.firstName,
      lastName: input.lastName,
      ownerEmail: input.ownerEmail.toLowerCase(),
      ownerPhone: phone,
      ownerCreditBand: input.ownerCreditBand ?? null,
      ownershipPct: input.ownershipPct ?? null,
      product: input.product,
      requestedAmount: input.requestedAmount,
      useOfFunds: input.useOfFunds || null,
      status: score.tier === "UNQUALIFIED" ? "DECLINED" : score.buybox ? "PREQUALIFIED" : "NEW",
      leadScore: score.score,
      scoreTier: score.tier,
      declineReason: score.declineReason ?? null,
      source:
        input.utmSource?.toLowerCase().includes("google") ||
        input.utmSource?.toLowerCase().includes("bing")
          ? "PAID_SEARCH"
          : input.utmSource
          ? "PAID_SOCIAL"
          : "DIRECT",
      utmSource: input.utmSource,
      utmMedium: input.utmMedium,
      utmCampaign: input.utmCampaign,
      utmTerm: input.utmTerm,
      utmContent: input.utmContent,
      referrer: input.referrer,
      landingPath: input.landingPath,
      prospectId: matchedProspect?.id,
      consents: {
        create: [
          {
            consentType: "tcpa_sms_voice",
            consentText,
            consentVersion,
            ipAddress: ip,
            userAgent
          },
          {
            consentType: "esign",
            consentText: esignText,
            consentVersion,
            ipAddress: ip,
            userAgent
          }
        ]
      },
      events: {
        create: [
          {
            type: "created",
            payload: { score: score.score, tier: score.tier, ip, prospectMatched: Boolean(matchedProspect) }
          }
        ]
      }
    },
    select: { id: true, scoreTier: true }
  });

  // Optional CRM webhook forward.
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (webhookUrl) {
    forwardToWebhook(webhookUrl, created.id, {
      id: created.id,
      tier: created.scoreTier,
      score: score.score,
      legalName: input.legalName,
      ownerName: `${input.firstName} ${input.lastName}`,
      ownerEmail: input.ownerEmail.toLowerCase(),
      ownerPhone: phone,
      state: input.state,
      industry: input.industry,
      monthlyRevenue: input.monthlyRevenue,
      requestedAmount: input.requestedAmount,
      product: input.product
    }).catch(() => {
      // Silent fail — webhook failures should not block lead capture.
    });
  }

  return NextResponse.json({ ok: true, id: created.id, tier: created.scoreTier });
}

async function forwardToWebhook(url: string, applicationId: string, payload: unknown) {
  const secret = process.env.LEAD_WEBHOOK_SECRET ?? "";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Webhook-Secret": secret
    },
    body: JSON.stringify(payload)
  }).catch(() => null);
  await prisma.leadEvent.create({
    data: {
      applicationId,
      type: "webhook_sent",
      payload: { url, ok: Boolean(res && res.ok), status: res?.status ?? null }
    }
  });
}
