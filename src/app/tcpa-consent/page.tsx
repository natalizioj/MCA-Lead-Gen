import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "TCPA Consent" };

export default function Page() {
  return (
    <LegalPage title="TCPA Consent" effectiveDate="January 1, 2026">
      <p>
        By submitting your information through {brand.name}, you provide your prior express
        written consent to be contacted by {brand.name} and its lending and marketing partners
        regarding business financing products, at the email address and telephone number(s) you
        provided (including any wireless number).
      </p>

      <h2>What You're Agreeing To</h2>
      <ul className="list-disc pl-6">
        <li>Telephone calls and text messages (SMS/MMS), including those delivered by automatic telephone dialing system, prerecorded voice, or artificial voice technology.</li>
        <li>Emails regarding your application, offers, and related marketing.</li>
        <li>Communications related to servicing any financing you ultimately accept.</li>
      </ul>

      <h2>Frequency, Rates, Carriers</h2>
      <p>
        Message frequency varies based on your interactions. Standard message and data rates may
        apply. Carriers are not liable for delayed or undelivered messages.
      </p>

      <h2>Consent Is Not Required</h2>
      <p>
        You are not required to provide consent to call/text as a condition of purchasing any
        property, goods, or services. You may still apply by calling us directly at{" "}
        <a href={`tel:${brand.phone.replace(/\D/g, "")}`}>{brand.phone}</a>.
      </p>

      <h2>How to Opt Out</h2>
      <ul className="list-disc pl-6">
        <li><strong>SMS:</strong> reply <code>STOP</code> to any message to unsubscribe; reply <code>HELP</code> for help.</li>
        <li><strong>Email:</strong> click "unsubscribe" in any marketing email, or email <a href={`mailto:${brand.email}`}>{brand.email}</a>.</li>
        <li><strong>Phone:</strong> ask the agent to add your number to our internal Do-Not-Call list.</li>
      </ul>

      <h2>Recordkeeping</h2>
      <p>
        We retain a record of your consent — including the date, time, IP address, the language you
        agreed to, and the version of these disclosures — for compliance purposes.
      </p>

      <h2>Questions</h2>
      <p>
        For questions about this consent, email <a href={`mailto:${brand.email}`}>{brand.email}</a>.
      </p>
    </LegalPage>
  );
}
