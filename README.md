# MCA Lead Gen

Lead-generation site for merchant cash advance, short-term business loans, and
business lines of credit. Targets the same SMB demographic as OnDeck, Forward
Financing, Lendio, and Credibly: U.S. businesses with $10K+ monthly revenue,
6+ months in business, FICO 550+.

Includes:

- **Marketing site** — homepage, product pages, how-it-works, FAQ, about, contact.
- **Multi-step application** — 5-step qualifier + apply flow with TCPA / E-Sign
  consent capture, soft-credit-style messaging, sessionStorage progress save,
  UTM/referrer attribution, honeypot anti-spam, and rate limiting.
- **Lead API** — `/api/apply` validates with Zod, scores against a configurable
  buybox, dedupes 24-hour duplicates, links to known UCC prospects, persists
  immutable consent records, and forwards to your CRM via webhook.
- **Admin dashboard** — `/admin?token=…` view of recent applications and
  high-priority UCC prospects.
- **UCC ingestion pipeline** — CLI that ingests bulk UCC-1 exports from state
  Secretary of State portals, normalizes them, dedupes, and rolls each filing up
  to a Prospect record with renewal-window scoring. Recognizes known MCA funders
  as secured parties for high-priority targeting.
- **Legal scaffolds** — Privacy Policy, Terms of Use, TCPA Consent (all marked
  for counsel review).

> ⚠️ **Compliance reminder.** MCA / SMB lending marketing is regulated under
> TCPA, CAN-SPAM, GLBA, the FTC Act, and a growing patchwork of state
> "commercial financing disclosure" laws (CA SB 1235, NY 23-A, UT SB 183, VA HB
> 1027, etc.). The included legal pages are scaffolds — have counsel review
> them before launch. The TCPA consent capture is real (IP, UA, language
> version, timestamp persisted in `ConsentLog`) but the surrounding policy is
> your responsibility.

---

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Prisma** ORM against **Postgres** (Supabase or Neon recommended)
- **Zod** for validation
- **csv-parse** for UCC bulk-file ingestion

## Local setup

```bash
# 1. install deps
npm install            # or pnpm install / yarn / bun

# 2. configure env
cp .env.example .env.local
# edit .env.local — at minimum set DATABASE_URL and ADMIN_TOKEN
#   ADMIN_TOKEN: openssl rand -hex 32

# 3. push schema to your Postgres
npm run db:push        # or: npx prisma migrate dev --name init

# 4. start dev server
npm run dev
# open http://localhost:3000
```

Visit:
- `/` — homepage
- `/apply` — 5-step application
- `/admin?token=YOUR_ADMIN_TOKEN` — leads dashboard

## Deploying

Recommended: **Vercel** (Next.js host) + **Supabase** or **Neon** (Postgres).

1. Push this repo to GitHub.
2. Import into Vercel.
3. In Vercel project settings → Environment Variables, add the same keys as
   `.env.example`. `DATABASE_URL` should be Supabase/Neon's pooled connection
   string (Supabase: the `?pgbouncer=true&connection_limit=1` style).
4. Trigger a build. The `postinstall` and `build` scripts both run
   `prisma generate`.
5. After first deploy, run `npx prisma migrate deploy` against your prod DB
   (locally with `DATABASE_URL=… npx prisma migrate deploy`).

## UCC prospecting

UCC-1 filings are public records that show, in real time, which businesses
just took financing — and from whom. They're the highest-converting source for
MCA renewal / refinance / stacking outreach.

### How it works

```
state SOS bulk export (CSV)
        │
        ▼
scripts/ingest-ucc.ts  ──► UccFiling rows (raw, deduped by hash)
        │
        ▼
rollup logic in lib/ucc/ingest.ts
        │
        ▼
Prospect rows  ─► lastFundedAt, lastSecuredParty, stackedFunders,
                  estimatedRenewal (lastFunded + 9 months), prospectScore
```

### Adding a new state

1. Open `src/lib/ucc/sources.ts`.
2. Append a `UccSource` entry with the state code, the SOS portal URL, and a
   `fieldMap` of the CSV column names → our normalized field names.
3. Done. The CLI script auto-discovers it.

### Running an ingestion

```bash
# example: drop California's monthly export at ./data/ucc/ca-2026-01.csv
npm run ingest:ucc -- --state CA --file ./data/ucc/ca-2026-01.csv

# included sample (6 rows) to test end-to-end:
npm run ingest:ucc -- --state CA --file ./data/ucc/SAMPLE-ca-2026-01.csv
```

After ingestion, hit `/admin?token=…` and you'll see the highest-scoring
prospects sorted by renewal window.

### Where to get UCC data

| State | Bulk data | Notes |
|-------|-----------|-------|
| CA    | Yes       | bizfileonline.sos.ca.gov — CA Business Connect subscription |
| FL    | Yes       | floridaucc.com — daily index, public records request |
| TX    | Yes       | sos.state.tx.us — SOSDirect subscription; weekly fixed-width |
| IL    | Yes       | ilsos.gov — bulk data agreement required |
| NY    | Vendor    | search-only on the SOS portal; use Lien Solutions / WK |

Vendor alternatives that aggregate UCC nationwide:
- UCC.com (Lien Solutions / Wolters Kluwer)
- CSC Global
- Bloomberg / Westlaw / LexisNexis

### Prospect score

`computeProspectScore()` in `src/lib/ucc/ingest.ts`:

- **Freshness** (0–85): peaks at 6–12 months post-filing (the renewal window).
- **MCA-funder bonus** (+20): if the last secured party is a known MCA / alt-
  finance provider (OnDeck, Forward, Credibly, Kapitus, Rapid Finance, etc.).
  Configure the list in `src/lib/ucc/sources.ts` → `MCA_FUNDERS`.
- **Stacking bonus** (+0 to +10): more filings → more existing funders → more
  open to additional offers (also a higher-risk profile, surfaced for review).

## Compliance hooks (already in place)

- **TCPA consent** is captured explicitly in the apply flow with two checkboxes
  (one for SMS/voice, one for E-Sign). Both are required to submit. We store
  the consent text, version, IP, user-agent, and timestamp in `ConsentLog`
  rows that **must not be deleted** — they're your defense against TCPA suits.
- **Soft credit pull** language is consistently used — only use a soft pull
  for prequalification. Hard pulls require an additional, explicit consent
  step (build this when you wire to a credit data provider).
- **Honeypot field** silently drops bot submissions.
- **Rate limit** (in-memory) on `/api/apply`. Swap for Upstash/Vercel KV in prod.
- **DNC checks** are NOT included — wire your outbound dialer to the federal
  DNC API and any state DNC lists before any outbound calling.
- **State financing-disclosure laws** (CA, NY, UT, VA, etc.) require specific
  disclosures BEFORE you make commercial financing offers in those states.
  This site does not display offers itself, but the funder partners you forward
  leads to are responsible — make sure they comply.

## Project layout

```
prisma/
  schema.prisma                  # Application, Prospect, UccFiling, ConsentLog, LeadEvent
scripts/
  ingest-ucc.ts                  # CLI: pnpm ingest:ucc --state XX --file …
src/
  app/
    page.tsx                     # homepage
    apply/page.tsx               # 5-step application
    thank-you/page.tsx           # post-apply confirmation
    api/apply/route.ts           # POST handler (validate, score, persist, webhook)
    admin/page.tsx               # gated lead dashboard
    products/{mca,term-loan,line-of-credit}/page.tsx
    how-it-works/, faq/, about/, contact/
    privacy/, terms/, tcpa-consent/
  components/
    ApplyForm.tsx                # multi-step form + consent capture
    Header.tsx, Footer.tsx
    ProductPage.tsx, LegalPage.tsx
  lib/
    db.ts                        # Prisma client
    validations.ts               # Zod schemas
    scoring.ts                   # lead score / buybox
    industries.ts                # industry + credit band lists
    brand.ts                     # brand name/phone/email from env
    ucc/sources.ts               # state SOS source registry, MCA funder list
    ucc/normalize.ts             # CSV row → normalized filing
    ucc/ingest.ts                # filing → DB, prospect rollup, scoring
data/ucc/                        # drop bulk exports here (gitignored)
```

## Roadmap (suggested order)

1. **Plaid bank-statement linking** on the application form (replaces manual CSV).
2. **Auth provider** for `/admin` (Clerk / NextAuth) instead of token URL.
3. **Outbound dialer integration** (CallRail, Aircall) with federal/state DNC
   scrub before calls.
4. **CRM connectors** (HubSpot, Salesforce, GHL) beyond the generic webhook.
5. **A/B testing** on the qualifier order (revenue-first vs. ask-first).
6. **State-specific routing** so leads in CA/NY/UT etc. only flow to funders
   compliant with each state's commercial-financing-disclosure law.
7. **Aged-lead vendor integrations** (BoberDoo, LeadsMarket) — wire to the same
   `Prospect` and `Application` tables.

## License

Private. Do not redistribute without permission.
