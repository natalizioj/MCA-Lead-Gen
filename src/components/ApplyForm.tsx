"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { INDUSTRIES, CREDIT_BANDS } from "@/lib/industries";
import { brand } from "@/lib/brand";
import { honeypotField } from "@/lib/validations";

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA",
  "ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK",
  "OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"
];

type Step = 1 | 2 | 3 | 4 | 5;

interface FormState {
  // Step 1: qualifier
  monthlyRevenue: string;
  yearsInBusiness: string;
  state: string;
  industry: string;
  // Step 2: ask
  requestedAmount: string;
  product: string;
  useOfFunds: string;
  // Step 3: business
  legalName: string;
  dba: string;
  ein: string;
  entityType: string;
  zip: string;
  website: string;
  // Step 4: owner
  firstName: string;
  lastName: string;
  ownerEmail: string;
  ownerPhone: string;
  ownerCreditBand: string;
  ownershipPct: string;
  // Step 5: consent
  tcpaConsent: boolean;
  esignConsent: boolean;
}

const EMPTY: FormState = {
  monthlyRevenue: "",
  yearsInBusiness: "",
  state: "",
  industry: "",
  requestedAmount: "",
  product: "UNSURE",
  useOfFunds: "",
  legalName: "",
  dba: "",
  ein: "",
  entityType: "",
  zip: "",
  website: "",
  firstName: "",
  lastName: "",
  ownerEmail: "",
  ownerPhone: "",
  ownerCreditBand: "",
  ownershipPct: "",
  tcpaConsent: false,
  esignConsent: false
};

export function ApplyForm() {
  const router = useRouter();
  const search = useSearchParams();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  // Persist progress across reloads so users don't lose work.
  useEffect(() => {
    const raw = typeof window !== "undefined" ? window.sessionStorage.getItem("apply_state") : null;
    if (raw) {
      try { setForm({ ...EMPTY, ...JSON.parse(raw) }); } catch { /* ignore */ }
    }
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("apply_state", JSON.stringify(form));
    }
  }, [form]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => {
      if (!(k in e)) return e;
      const { [k]: _omit, ...rest } = e;
      return rest;
    });
  };

  const validateStep = (s: Step): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (s === 1) {
      if (!form.monthlyRevenue || Number(form.monthlyRevenue) < 0) errs.monthlyRevenue = "Required";
      if (!form.yearsInBusiness || Number(form.yearsInBusiness) < 0) errs.yearsInBusiness = "Required";
      if (!form.state) errs.state = "Required";
      if (!form.industry) errs.industry = "Required";
    } else if (s === 2) {
      if (!form.requestedAmount || Number(form.requestedAmount) < 1000) errs.requestedAmount = "Minimum $1,000";
    } else if (s === 3) {
      if (form.legalName.trim().length < 2) errs.legalName = "Required";
      if (!/^\d{5}(-\d{4})?$/.test(form.zip)) errs.zip = "5-digit ZIP";
      if (form.ein && !/^\d{2}-?\d{7}$/.test(form.ein)) errs.ein = "9-digit EIN";
      if (form.website && !/^https?:\/\//.test(form.website)) errs.website = "Include http(s)://";
    } else if (s === 4) {
      if (!form.firstName.trim()) errs.firstName = "Required";
      if (!form.lastName.trim()) errs.lastName = "Required";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.ownerEmail)) errs.ownerEmail = "Valid email";
      if (form.ownerPhone.replace(/\D/g, "").length < 10) errs.ownerPhone = "10+ digits";
    } else if (s === 5) {
      if (!form.tcpaConsent) errs.tcpaConsent = "Required to apply";
      if (!form.esignConsent) errs.esignConsent = "Required to apply";
    }
    return errs;
  };

  const next = () => {
    const errs = validateStep(step);
    setErrors(errs);
    if (Object.keys(errs).length === 0 && step < 5) setStep((s) => (s + 1) as Step);
  };
  const back = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  const consentVersion = "v1.0-2026-01";
  const tcpaText = useMemo(
    () => `By checking this box and clicking Submit, I provide my prior express written consent for ${brand.name} and one or more of its lending and marketing partners to contact me at the telephone number provided above (including my wireless number) using automatic telephone dialing systems, artificial or prerecorded voice messages, and/or text messages (SMS/MMS), for marketing and servicing purposes regarding business financing products. I understand that consent is not a condition of any purchase. Message and data rates may apply. I may revoke consent at any time by replying STOP, or by emailing ${brand.email}.`,
    []
  );
  const esignText = `I agree to receive disclosures, notices, and other communications electronically, and to use electronic signatures in my transactions with ${brand.name}. I have a system capable of accessing PDF files and an active email account at the address provided.`;

  async function submit() {
    const errs = validateStep(5);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitting(true);
    setServerError(null);
    try {
      const payload = {
        ...form,
        monthlyRevenue: Number(form.monthlyRevenue),
        yearsInBusiness: Number(form.yearsInBusiness),
        requestedAmount: Number(form.requestedAmount),
        ownershipPct: form.ownershipPct ? Number(form.ownershipPct) : undefined,
        utmSource: search.get("utm_source") ?? undefined,
        utmMedium: search.get("utm_medium") ?? undefined,
        utmCampaign: search.get("utm_campaign") ?? undefined,
        utmTerm: search.get("utm_term") ?? undefined,
        utmContent: search.get("utm_content") ?? undefined,
        referrer: typeof document !== "undefined" ? document.referrer : undefined,
        landingPath: typeof window !== "undefined" ? window.location.pathname : undefined,
        [honeypotField]: honeypot,
        consentVersion,
        tcpaText,
        esignText
      };
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error ?? "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      if (typeof window !== "undefined") window.sessionStorage.removeItem("apply_state");
      router.push(`/thank-you?id=${encodeURIComponent(data.id ?? "")}&tier=${encodeURIComponent(data.tier ?? "")}`);
    } catch {
      setServerError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="card">
      <ProgressBar step={step} />
      {step === 1 && <Step1 form={form} set={set} errors={errors} />}
      {step === 2 && <Step2 form={form} set={set} errors={errors} />}
      {step === 3 && <Step3 form={form} set={set} errors={errors} />}
      {step === 4 && <Step4 form={form} set={set} errors={errors} />}
      {step === 5 && (
        <Step5
          form={form}
          set={set}
          errors={errors}
          tcpaText={tcpaText}
          esignText={esignText}
          serverError={serverError}
        />
      )}

      {/* Honeypot — invisible to humans, irresistible to bots. */}
      <input
        type="text"
        name={honeypotField}
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={back}
          disabled={step === 1 || submitting}
          className="text-sm font-semibold text-slate-500 hover:text-slate-800 disabled:opacity-40"
        >
          ← Back
        </button>
        {step < 5 ? (
          <button type="button" onClick={next} className="btn-primary">
            Continue
          </button>
        ) : (
          <button type="button" onClick={submit} disabled={submitting} className="btn-primary">
            {submitting ? "Submitting…" : "Submit Application"}
          </button>
        )}
      </div>
    </div>
  );
}

function ProgressBar({ step }: { step: Step }) {
  const labels = ["Qualify", "Funding", "Business", "Owner", "Review"];
  return (
    <div className="mb-8">
      <div className="flex justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
        {labels.map((l, i) => (
          <span key={l} className={i + 1 <= step ? "text-brand-500" : ""}>{l}</span>
        ))}
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div className="h-full bg-brand-500 transition-all" style={{ width: `${(step / 5) * 100}%` }} />
      </div>
    </div>
  );
}

type SubProps = {
  form: FormState;
  set: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
  errors: Record<string, string>;
};

function Step1({ form, set, errors }: SubProps) {
  return (
    <>
      <h2 className="text-2xl font-bold">First, the basics.</h2>
      <p className="mt-1 text-sm text-slate-600">Soft credit pull only. No impact on your score.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Average monthly revenue ($)</label>
          <input type="number" min={0} className="input" value={form.monthlyRevenue} onChange={(e) => set("monthlyRevenue", e.target.value)} />
          {errors.monthlyRevenue && <p className="field-error">{errors.monthlyRevenue}</p>}
        </div>
        <div>
          <label className="label">Years in business</label>
          <input type="number" step={0.5} min={0} className="input" value={form.yearsInBusiness} onChange={(e) => set("yearsInBusiness", e.target.value)} />
          {errors.yearsInBusiness && <p className="field-error">{errors.yearsInBusiness}</p>}
        </div>
        <div>
          <label className="label">State</label>
          <select className="input" value={form.state} onChange={(e) => set("state", e.target.value)}>
            <option value="">Select a state</option>
            {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.state && <p className="field-error">{errors.state}</p>}
        </div>
        <div>
          <label className="label">Industry</label>
          <select className="input" value={form.industry} onChange={(e) => set("industry", e.target.value)}>
            <option value="">Select an industry</option>
            {INDUSTRIES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.industry && <p className="field-error">{errors.industry}</p>}
        </div>
      </div>
    </>
  );
}

function Step2({ form, set, errors }: SubProps) {
  return (
    <>
      <h2 className="text-2xl font-bold">How much do you need?</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label">Amount requested ($)</label>
          <input type="number" min={1000} step={1000} className="input" value={form.requestedAmount} onChange={(e) => set("requestedAmount", e.target.value)} />
          {errors.requestedAmount && <p className="field-error">{errors.requestedAmount}</p>}
        </div>
        <div>
          <label className="label">Preferred product</label>
          <select className="input" value={form.product} onChange={(e) => set("product", e.target.value)}>
            <option value="UNSURE">Not sure — show me options</option>
            <option value="MCA">Merchant cash advance</option>
            <option value="TERM_LOAN">Short-term loan</option>
            <option value="LINE_OF_CREDIT">Line of credit</option>
            <option value="EQUIPMENT">Equipment financing</option>
            <option value="SBA">SBA loan</option>
          </select>
        </div>
        <div>
          <label className="label">Primary use of funds (optional)</label>
          <input className="input" placeholder="e.g. payroll, inventory, expansion" value={form.useOfFunds} onChange={(e) => set("useOfFunds", e.target.value)} />
        </div>
      </div>
    </>
  );
}

function Step3({ form, set, errors }: SubProps) {
  return (
    <>
      <h2 className="text-2xl font-bold">About your business.</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label">Legal business name</label>
          <input className="input" value={form.legalName} onChange={(e) => set("legalName", e.target.value)} />
          {errors.legalName && <p className="field-error">{errors.legalName}</p>}
        </div>
        <div>
          <label className="label">DBA (optional)</label>
          <input className="input" value={form.dba} onChange={(e) => set("dba", e.target.value)} />
        </div>
        <div>
          <label className="label">EIN (optional)</label>
          <input className="input" placeholder="XX-XXXXXXX" value={form.ein} onChange={(e) => set("ein", e.target.value)} />
          {errors.ein && <p className="field-error">{errors.ein}</p>}
        </div>
        <div>
          <label className="label">Entity type</label>
          <select className="input" value={form.entityType} onChange={(e) => set("entityType", e.target.value)}>
            <option value="">Select</option>
            <option>Sole Proprietor</option>
            <option>LLC</option>
            <option>S-Corp</option>
            <option>C-Corp</option>
            <option>Partnership</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="label">ZIP</label>
          <input className="input" inputMode="numeric" maxLength={10} value={form.zip} onChange={(e) => set("zip", e.target.value)} />
          {errors.zip && <p className="field-error">{errors.zip}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="label">Website (optional)</label>
          <input className="input" placeholder="https://" value={form.website} onChange={(e) => set("website", e.target.value)} />
          {errors.website && <p className="field-error">{errors.website}</p>}
        </div>
      </div>
    </>
  );
}

function Step4({ form, set, errors }: SubProps) {
  return (
    <>
      <h2 className="text-2xl font-bold">About you, the owner.</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">First name</label>
          <input className="input" value={form.firstName} onChange={(e) => set("firstName", e.target.value)} />
          {errors.firstName && <p className="field-error">{errors.firstName}</p>}
        </div>
        <div>
          <label className="label">Last name</label>
          <input className="input" value={form.lastName} onChange={(e) => set("lastName", e.target.value)} />
          {errors.lastName && <p className="field-error">{errors.lastName}</p>}
        </div>
        <div>
          <label className="label">Email</label>
          <input type="email" className="input" value={form.ownerEmail} onChange={(e) => set("ownerEmail", e.target.value)} />
          {errors.ownerEmail && <p className="field-error">{errors.ownerEmail}</p>}
        </div>
        <div>
          <label className="label">Mobile phone</label>
          <input type="tel" className="input" value={form.ownerPhone} onChange={(e) => set("ownerPhone", e.target.value)} />
          {errors.ownerPhone && <p className="field-error">{errors.ownerPhone}</p>}
        </div>
        <div>
          <label className="label">Personal credit (estimate)</label>
          <select className="input" value={form.ownerCreditBand} onChange={(e) => set("ownerCreditBand", e.target.value)}>
            <option value="">Select</option>
            {CREDIT_BANDS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Ownership % (optional)</label>
          <input type="number" min={0} max={100} className="input" value={form.ownershipPct} onChange={(e) => set("ownershipPct", e.target.value)} />
        </div>
      </div>
    </>
  );
}

function Step5({
  form,
  set,
  errors,
  tcpaText,
  esignText,
  serverError
}: SubProps & { tcpaText: string; esignText: string; serverError: string | null }) {
  return (
    <>
      <h2 className="text-2xl font-bold">Review & submit.</h2>
      <p className="mt-1 text-sm text-slate-600">Confirm consent so we can call/text the offers we find for you.</p>

      <div className="mt-6 rounded-lg bg-slate-50 p-4 text-sm">
        <div className="grid grid-cols-2 gap-y-2">
          <div className="text-slate-500">Business</div>
          <div className="text-slate-900">{form.legalName}</div>
          <div className="text-slate-500">Monthly revenue</div>
          <div className="text-slate-900">${Number(form.monthlyRevenue || 0).toLocaleString()}</div>
          <div className="text-slate-500">Years in business</div>
          <div className="text-slate-900">{form.yearsInBusiness}</div>
          <div className="text-slate-500">Amount requested</div>
          <div className="text-slate-900">${Number(form.requestedAmount || 0).toLocaleString()}</div>
          <div className="text-slate-500">Contact</div>
          <div className="text-slate-900">{form.firstName} {form.lastName} · {form.ownerPhone}</div>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <label className="flex gap-3 rounded-lg border border-slate-200 p-4">
          <input
            type="checkbox"
            checked={form.tcpaConsent}
            onChange={(e) => set("tcpaConsent", e.target.checked)}
            className="mt-1 h-4 w-4"
          />
          <span className="text-xs leading-relaxed text-slate-600">{tcpaText}</span>
        </label>
        {errors.tcpaConsent && <p className="field-error">{errors.tcpaConsent}</p>}

        <label className="flex gap-3 rounded-lg border border-slate-200 p-4">
          <input
            type="checkbox"
            checked={form.esignConsent}
            onChange={(e) => set("esignConsent", e.target.checked)}
            className="mt-1 h-4 w-4"
          />
          <span className="text-xs leading-relaxed text-slate-600">{esignText}</span>
        </label>
        {errors.esignConsent && <p className="field-error">{errors.esignConsent}</p>}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Submitting acknowledges our{" "}
        <Link href="/terms" className="underline">Terms</Link>,{" "}
        <Link href="/privacy" className="underline">Privacy Policy</Link>, and{" "}
        <Link href="/tcpa-consent" className="underline">TCPA Consent</Link>.
      </p>

      {serverError && (
        <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{serverError}</div>
      )}
    </>
  );
}
